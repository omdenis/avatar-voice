import { spawn } from 'child_process';

export function proofread(claudePath: string, prompt: string, text: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const input = `${prompt}\n\n${text}`;
    let stdout = '';
    let stderr = '';
    let done = false;

    const child = spawn(claudePath, ['--print'], {
      stdio: ['pipe', 'pipe', 'pipe'],
    });

    const timer = setTimeout(() => {
      if (done) return;
      done = true;
      child.kill('SIGTERM');
      reject(new Error('Claude timed out after 30s'));
    }, 30000);

    child.stdin.write(input);
    child.stdin.end();

    child.stdout.on('data', (d: Buffer) => { stdout += d.toString(); });
    child.stderr.on('data', (d: Buffer) => { stderr += d.toString(); });

    child.on('close', (code) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      if (code === 0 && stdout.trim()) {
        resolve(stdout.trim());
      } else {
        reject(new Error(stderr.trim().split('\n')[0] || `claude exited with code ${code}`));
      }
    });

    child.on('error', (err) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      reject(err);
    });
  });
}
