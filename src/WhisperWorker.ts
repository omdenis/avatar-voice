import { spawn, ChildProcess } from 'child_process';
import { exec } from 'child_process';
import { promisify } from 'util';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';

const execAsync = promisify(exec);

// Python worker: loads model once, transcribes on demand via stdin/stdout
const WORKER_PY = `
import sys, json, whisper

model = whisper.load_model(sys.argv[1])
sys.stderr.write('ready\\n')
sys.stderr.flush()

for line in sys.stdin:
    line = line.strip()
    if not line:
        continue
    try:
        d = json.loads(line)
        lang = d.get('language') or None
        result = model.transcribe(d['audio'], language=lang)
        print(json.dumps({'text': result['text'].strip()}), flush=True)
    except Exception as e:
        print(json.dumps({'error': str(e)}), flush=True)
`.trimStart();

type State = 'idle' | 'loading' | 'ready' | 'dead';

export class WhisperWorker {
  private state: State = 'idle';
  private process: ChildProcess | null = null;
  private loadPromise: Promise<void> | null = null;
  private loadResolve: (() => void) | null = null;
  private loadReject: ((err: Error) => void) | null = null;
  private pending: { resolve: (t: string) => void; reject: (e: Error) => void } | null = null;
  private stdoutBuf = '';
  private scriptPath = path.join(os.tmpdir(), 'avatar-voice-worker.py');

  constructor(private whisperBin: string, private model: string) {}

  get isReady(): boolean { return this.state === 'ready'; }
  get isLoading(): boolean { return this.state === 'loading'; }

  /** Ensures the model is loaded. Returns a promise that resolves when ready. */
  async ensureLoaded(): Promise<void> {
    if (this.state === 'ready') return;
    if (this.state === 'loading') return this.loadPromise!;

    this.state = 'loading';
    this.loadPromise = new Promise<void>((resolve, reject) => {
      this.loadResolve = resolve;
      this.loadReject = reject;
    });

    try {
      await this.spawn();
    } catch (err) {
      this.state = 'dead';
      this.loadReject?.(err instanceof Error ? err : new Error(String(err)));
      throw err;
    }

    return this.loadPromise;
  }

  private async spawn(): Promise<void> {
    fs.writeFileSync(this.scriptPath, WORKER_PY, 'utf8');
    const python = await this.findPython();

    this.process = spawn(python, [this.scriptPath, this.model], {
      stdio: ['pipe', 'pipe', 'pipe'],
    });

    this.process.stderr!.on('data', (data: Buffer) => {
      const text = data.toString();
      if (text.includes('ready')) {
        this.state = 'ready';
        this.loadResolve?.();
        this.loadResolve = null;
        this.loadReject = null;
      }
    });

    this.process.stdout!.on('data', (data: Buffer) => {
      this.stdoutBuf += data.toString();
      const lines = this.stdoutBuf.split('\n');
      this.stdoutBuf = lines.pop() ?? '';
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        try {
          const msg = JSON.parse(trimmed);
          if (this.pending) {
            if (msg.error) {
              this.pending.reject(new Error(msg.error));
            } else {
              this.pending.resolve(msg.text ?? '');
            }
            this.pending = null;
          }
        } catch {}
      }
    });

    this.process.on('error', (err) => {
      this.state = 'dead';
      this.loadReject?.(err);
      this.loadResolve = null;
      this.loadReject = null;
      this.pending?.reject(err);
      this.pending = null;
    });

    this.process.on('close', (code) => {
      this.state = 'dead';
      this.process = null;
      const err = new Error(`Whisper worker exited (code ${code})`);
      this.loadReject?.(err);
      this.loadResolve = null;
      this.loadReject = null;
      this.pending?.reject(err);
      this.pending = null;
    });
  }

  async transcribe(audioPath: string, language: string): Promise<string> {
    if (this.state !== 'ready' || !this.process) {
      throw new Error('Whisper worker not ready');
    }
    return new Promise((resolve, reject) => {
      this.pending = { resolve, reject };
      const msg = JSON.stringify({ audio: audioPath, language }) + '\n';
      this.process!.stdin!.write(msg);
    });
  }

  destroy(): void {
    if (this.process) {
      try { this.process.kill(); } catch {}
      this.process = null;
    }
    this.state = 'idle';
    this.loadPromise = null;
    this.loadResolve = null;
    this.loadReject = null;
    this.pending = null;
    try { fs.unlinkSync(this.scriptPath); } catch {}
  }

  private async findPython(): Promise<string> {
    // Try to read shebang from the whisper script
    try {
      const { stdout } = await execAsync(`which "${this.whisperBin}"`);
      const whisperFile = stdout.trim();
      const content = fs.readFileSync(whisperFile, 'utf8');
      const firstLine = content.split('\n')[0];
      if (firstLine.startsWith('#!')) {
        const shebang = firstLine.slice(2).trim();
        // Handle "#!/usr/bin/env python3" vs "#!/path/to/python"
        const envMatch = shebang.match(/env\s+(\S+)/);
        if (envMatch) return envMatch[1];
        return shebang;
      }
    } catch {}

    // Fallback: find Python that has whisper installed
    for (const py of ['python3', 'python']) {
      try {
        await execAsync(`${py} -c "import whisper"`);
        return py;
      } catch {}
    }

    throw new Error('Cannot find Python with openai-whisper installed');
  }
}
