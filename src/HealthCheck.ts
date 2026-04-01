import { exec } from 'child_process';
import { promisify } from 'util';
import type AvatarVoicePlugin from './main';

const execAsync = promisify(exec);

export interface HealthCheckResult {
  lines: string[];
  criticalErrors: string[];
}

/** Returns true if the whisper binary exists and responds to --help */
async function isWhisperCallable(bin: string): Promise<boolean> {
  try {
    await execAsync(`"${bin}" --help`);
    return true;
  } catch (err: any) {
    if (err?.code === 'ENOENT' || err?.message?.includes('not found') || err?.message?.includes('No such file')) {
      return false;
    }
    // Non-zero exit is still OK if it's a real whisper (it exits 0 on --help, but handle edge cases)
    const combined = (err?.stdout ?? '') + (err?.stderr ?? '');
    return combined.includes('whisper') || combined.includes('usage') || combined.includes('model');
  }
}

/** Tries to get openai-whisper version via pip */
async function getWhisperVersion(): Promise<string | null> {
  for (const pip of ['pip3', 'pip']) {
    try {
      const { stdout } = await execAsync(`${pip} show openai-whisper`);
      const match = stdout.match(/Version:\s*(.+)/);
      if (match) return match[1].trim();
    } catch {}
  }
  return null;
}

export async function runHealthCheck(plugin: AvatarVoicePlugin): Promise<HealthCheckResult> {
  const lines: string[] = [];
  const criticalErrors: string[] = [];

  const callable = await isWhisperCallable(plugin.settings.whisperPath);
  if (callable) {
    const version = await getWhisperVersion();
    const versionStr = version ? ` ${version}` : '';
    lines.push(`✓ whisper${versionStr}: OK`);
    console.log(`[avatar-voice] whisper ok, version: ${version ?? 'unknown'}`);
  } else {
    const msg = `whisper not found at: ${plugin.settings.whisperPath}`;
    lines.push(`✗ whisper: ${msg}`);
    criticalErrors.push(msg);
  }

  return { lines, criticalErrors };
}
