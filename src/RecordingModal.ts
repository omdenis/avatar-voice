import { App, Editor, Modal, Notice } from 'obsidian';
import * as os from 'os';
import * as path from 'path';
import * as fs from 'fs';
import type AvatarVoicePlugin from './main';
import type { WhisperWorker } from './WhisperWorker';
import { proofread } from './ClaudeProofreader';
import { getStrings } from './i18n';

export class RecordingModal extends Modal {
  private mediaRecorder: MediaRecorder | null = null;
  private chunks: Blob[] = [];
  private selectedLanguage: string;
  private statusEl!: HTMLElement;
  private stopBtn!: HTMLButtonElement;
  private langSelect!: HTMLSelectElement;

  constructor(
    app: App,
    private plugin: AvatarVoicePlugin,
    private editor: Editor,
    private worker: WhisperWorker,
  ) {
    super(app);
    this.selectedLanguage = plugin.settings.lastLanguage;
  }

  onOpen(): void {
    const s = getStrings(this.app);
    const { contentEl } = this;
    contentEl.empty();

    contentEl.createEl('h2', { text: `${s.modalTitle} (${this.plugin.settings.whisperModel})` });

    // Language selector row
    const row = contentEl.createDiv();
    row.style.display = 'flex';
    row.style.alignItems = 'center';
    row.style.gap = '8px';
    row.style.marginBottom = '16px';

    row.createEl('label', { text: s.languageLabel });

    this.langSelect = row.createEl('select');
    const langs = this.plugin.settings.languages
      .split(',')
      .map(l => l.trim())
      .filter(Boolean);
    for (const lang of langs) {
      const opt = this.langSelect.createEl('option', { text: lang, value: lang });
      if (lang === this.selectedLanguage) opt.selected = true;
    }
    this.langSelect.addEventListener('change', () => {
      this.selectedLanguage = this.langSelect.value;
    });

    // Status line
    this.statusEl = contentEl.createEl('p', { text: s.statusRecording });
    this.statusEl.style.fontSize = '13px';
    this.statusEl.style.color = 'var(--text-muted)';
    this.statusEl.style.margin = '0 0 12px 0';

    // Stop button
    this.stopBtn = contentEl.createEl('button', { text: s.stopButton });
    this.stopBtn.style.width = '100%';
    this.stopBtn.addEventListener('click', () => this.stopRecording());

    // Start recording and focus stop button
    this.startRecording().then(() => {
      this.stopBtn.focus();
    });
  }

  private async startRecording(): Promise<void> {
    const s = getStrings(this.app);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.chunks = [];
      this.mediaRecorder = new MediaRecorder(stream);
      this.mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) this.chunks.push(e.data);
      };
      this.mediaRecorder.start();
    } catch (err: any) {
      new Notice(`${s.noticeMicError} ${err.message}`);
      this.close();
    }
  }

  private async stopRecording(): Promise<void> {
    const s = getStrings(this.app);
    if (!this.mediaRecorder || this.mediaRecorder.state === 'inactive') return;
    this.stopBtn.disabled = true;
    this.langSelect.disabled = true;

    this.plugin.settings.lastLanguage = this.selectedLanguage;
    await this.plugin.saveSettings();

    await new Promise<void>(resolve => {
      this.mediaRecorder!.onstop = () => resolve();
      this.mediaRecorder!.stop();
      this.mediaRecorder!.stream.getTracks().forEach(t => t.stop());
    });

    const blob = new Blob(this.chunks, { type: 'audio/webm' });
    const arrayBuffer = await blob.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const tmpDir = os.tmpdir();
    const audioPath = path.join(tmpDir, `avatar-voice-${Date.now()}.webm`);

    try {
      fs.writeFileSync(audioPath, buffer);

      if (!this.worker.isReady) {
        this.statusEl.setText(s.statusLoadingModel);
        await this.worker.ensureLoaded();
      }

      this.statusEl.setText(s.statusTranscribing);
      let text = await this.worker.transcribe(audioPath, this.selectedLanguage);

      if (this.plugin.settings.claudeEnabled) {
        this.statusEl.setText(s.statusProofreading);
        text = await proofread(
          this.plugin.settings.claudePath,
          this.plugin.settings.claudePrompt,
          text,
        );
      }

      const cursor = this.editor.getCursor();
      const line = this.editor.getLine(cursor.line);
      const charBefore = cursor.ch > 0 ? line[cursor.ch - 1] : '';
      if (charBefore && charBefore !== ' ' && charBefore !== '\n') {
        text = ' ' + text;
      }
      this.editor.replaceSelection(text);

      try { fs.unlinkSync(audioPath); } catch {}

      this.close();
    } catch (err: any) {
      this.statusEl.setText(`${s.statusError} ${err.message}`);
      this.stopBtn.disabled = false;
      this.langSelect.disabled = false;
      new Notice(`${s.noticeWhisperError} ${err.message}`, 10000);
      try { fs.unlinkSync(audioPath); } catch {}
    }
  }

  onClose(): void {
    if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
      this.mediaRecorder.stop();
      this.mediaRecorder.stream.getTracks().forEach(t => t.stop());
    }
    this.contentEl.empty();
  }
}
