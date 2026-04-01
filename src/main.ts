import { Editor, MarkdownView, Notice, Plugin } from 'obsidian';
import { AvatarVoiceSettings, DEFAULT_SETTINGS } from './settings';
import { AvatarVoiceSettingsTab } from './SettingsTab';
import { runHealthCheck, HealthCheckResult } from './HealthCheck';
import { HealthCheckModal } from './HealthCheckModal';
import { RecordingModal } from './RecordingModal';
import { WhisperWorker } from './WhisperWorker';
import { getStrings } from './i18n';

export default class AvatarVoicePlugin extends Plugin {
  settings!: AvatarVoiceSettings;
  healthStatus = 'Health check not run yet.';
  private worker: WhisperWorker | null = null;

  async onload() {
    if ((this.app as any).isMobile) {
      console.log('[avatar-voice] skipping load on mobile');
      return;
    }

    await this.loadSettings();
    this.addSettingTab(new AvatarVoiceSettingsTab(this.app, this));

    this.runStartupHealthCheck();
    console.log('[avatar-voice] loaded');
  }

  async triggerHealthCheck(): Promise<void> {
    this.healthStatus = 'Running…';
    try {
      const result = await runHealthCheck(this);
      this.healthStatus = result.lines.join('\n');
    } catch (err: any) {
      this.healthStatus = `Error: ${err.message}`;
    }
  }

  /** Call after whisperPath or whisperModel changes in settings */
  resetWorker(): void {
    this.worker?.destroy();
    this.worker = null;
  }

  private getWorker(): WhisperWorker {
    if (!this.worker) {
      this.worker = new WhisperWorker(this.settings.whisperPath, this.settings.whisperModel);
    }
    return this.worker;
  }

  private async runStartupHealthCheck(): Promise<void> {
    let healthResult: HealthCheckResult;
    try {
      healthResult = await runHealthCheck(this);
      this.healthStatus = healthResult.lines.join('\n');
    } catch (err: any) {
      this.healthStatus = `Error: ${err.message}`;
      healthResult = { lines: [this.healthStatus], criticalErrors: [err.message] };
    }

    if (healthResult.criticalErrors.length > 0) {
      console.error('[avatar-voice] critical health check failures:', healthResult.criticalErrors);
      new HealthCheckModal(this.app, healthResult.lines.join('\n'), () => {}).open();
      return;
    }

    this.registerFunctionality();
  }

  private openRecordingModal(editor: Editor): void {
    new RecordingModal(this.app, this, editor, this.getWorker()).open();
  }

  private registerFunctionality(): void {
    // Ribbon button
    const s = getStrings(this.app);
    this.addRibbonIcon('microphone', s.ribbonTooltip, () => {
      const view = this.app.workspace.getActiveViewOfType(MarkdownView);
      if (!view) {
        new Notice(getStrings(this.app).noticeOpenNote);
        return;
      }
      this.openRecordingModal(view.editor);
    });

    // Command palette
    this.addCommand({
      id: 'start-recording',
      name: 'Recording',
      editorCallback: (editor) => {
        this.openRecordingModal(editor);
      },
    });

    // Editor context menu (right-click in text)
    this.registerEvent(
      this.app.workspace.on('editor-menu', (menu, editor) => {
        menu.addItem((item) => {
          item
            .setTitle(getStrings(this.app).ribbonTooltip)
            .setIcon('microphone')
            .setSection('action')
            .onClick(() => this.openRecordingModal(editor));
        });
      })
    );
  }

  onunload() {
    this.worker?.destroy();
    this.worker = null;
    console.log('[avatar-voice] unloaded');
  }

  async loadSettings() {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
  }

  async saveSettings() {
    await this.saveData(this.settings);
  }
}
