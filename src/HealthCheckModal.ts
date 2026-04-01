import { App, Modal } from 'obsidian';
import { getStrings } from './i18n';

export class HealthCheckModal extends Modal {
  private readonly message: string;
  private onOk: () => void;

  constructor(app: App, message: string, onOk: () => void) {
    super(app);
    this.message = message;
    this.onOk = onOk;
  }

  onOpen(): void {
    const s = getStrings(this.app);
    const { contentEl } = this;
    contentEl.empty();

    contentEl.createEl('h2', { text: s.hModalTitle });

    const pre = contentEl.createEl('pre');
    pre.style.whiteSpace = 'pre-wrap';
    pre.style.background = 'var(--background-secondary)';
    pre.style.padding = '12px';
    pre.style.borderRadius = '6px';
    pre.style.fontSize = '13px';
    pre.style.marginBottom = '16px';
    pre.setText(this.message);

    contentEl.createEl('p', {
      text: s.hModalBody,
      attr: { style: 'color: var(--text-muted); font-size: 13px; margin-bottom: 16px;' },
    });

    const btn = contentEl.createEl('button', { text: s.hModalOk });
    btn.style.width = '100%';
    btn.addEventListener('click', () => {
      this.close();
      this.onOk();
    });
  }

  onClose(): void {
    this.contentEl.empty();
  }
}
