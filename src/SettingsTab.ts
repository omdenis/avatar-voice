import { App, PluginSettingTab, Setting } from 'obsidian';
import { WHISPER_MODELS, DEFAULT_CLAUDE_PROMPT } from './settings';
import { getStrings } from './i18n';
import type AvatarVoicePlugin from './main';

export class AvatarVoiceSettingsTab extends PluginSettingTab {
  constructor(app: App, private plugin: AvatarVoicePlugin) {
    super(app, plugin);
  }

  display(): void {
    const { containerEl } = this;
    const s = getStrings(this.app);
    containerEl.empty();

    new Setting(containerEl).setName(s.sWhisperHeading).setHeading();

    new Setting(containerEl)
      .setName(s.sWhisperPath)
      .setDesc(s.sWhisperPathDesc)
      .addText(text =>
        text
          .setPlaceholder('whisper')
          .setValue(this.plugin.settings.whisperPath)
          .onChange(async value => {
            this.plugin.settings.whisperPath = value.trim() || 'whisper';
            await this.plugin.saveSettings();
            this.plugin.resetWorker();
          })
      );

    new Setting(containerEl)
      .setName(s.sModel)
      .setDesc(s.sModelDesc)
      .addDropdown(drop => {
        for (const m of WHISPER_MODELS) drop.addOption(m, m);
        drop.setValue(this.plugin.settings.whisperModel);
        drop.onChange(async value => {
          this.plugin.settings.whisperModel = value;
          await this.plugin.saveSettings();
          this.plugin.resetWorker();
        });
      });

    new Setting(containerEl).setName(s.sRecordingHeading).setHeading();

    const langSetting = new Setting(containerEl)
      .setName(s.sLanguages)
      .addText(text =>
        text
          .setPlaceholder('en,ru')
          .setValue(this.plugin.settings.languages)
          .onChange(async value => {
            this.plugin.settings.languages = value;
            await this.plugin.saveSettings();
          })
      );
    langSetting.descEl.innerHTML =
      `${s.sLanguagesDesc} ` +
      `<a href="https://github.com/openai/whisper#available-models-and-languages" target="_blank">` +
      `Whisper language codes</a>`;

    new Setting(containerEl).setName(s.sClaudeHeading).setHeading();

    new Setting(containerEl)
      .setName(s.sClaudeEnable)
      .setDesc(s.sClaudeEnableDesc)
      .addToggle(toggle =>
        toggle
          .setValue(this.plugin.settings.claudeEnabled)
          .onChange(async value => {
            this.plugin.settings.claudeEnabled = value;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName(s.sClaudePath)
      .setDesc(s.sClaudePathDesc)
      .addText(text =>
        text
          .setPlaceholder('claude')
          .setValue(this.plugin.settings.claudePath)
          .onChange(async value => {
            this.plugin.settings.claudePath = value.trim() || 'claude';
            await this.plugin.saveSettings();
          })
      );

    const promptSetting = new Setting(containerEl)
      .setName(s.sClaudePrompt)
      .setDesc(s.sClaudePromptDesc);

    promptSetting.settingEl.style.flexWrap = 'wrap';
    promptSetting.controlEl.style.width = '100%';
    promptSetting.controlEl.style.flexDirection = 'column';
    promptSetting.controlEl.style.alignItems = 'stretch';

    const textarea = promptSetting.controlEl.createEl('textarea');
    textarea.value = this.plugin.settings.claudePrompt;
    textarea.rows = 4;
    textarea.style.width = '100%';
    textarea.style.resize = 'vertical';
    textarea.style.fontFamily = 'var(--font-monospace)';
    textarea.style.fontSize = '13px';
    textarea.style.marginBottom = '6px';
    textarea.addEventListener('input', async () => {
      this.plugin.settings.claudePrompt = textarea.value;
      await this.plugin.saveSettings();
    });

    const btnRow = promptSetting.controlEl.createDiv();
    btnRow.style.display = 'flex';
    btnRow.style.justifyContent = 'flex-end';

    const resetBtn = btnRow.createEl('button', { text: s.sClaudeReset });
    resetBtn.addEventListener('click', async () => {
      this.plugin.settings.claudePrompt = DEFAULT_CLAUDE_PROMPT;
      await this.plugin.saveSettings();
      textarea.value = DEFAULT_CLAUDE_PROMPT;
    });

    new Setting(containerEl).setName(s.sDiagnosticsHeading).setHeading();

    const healthSetting = new Setting(containerEl)
      .setName(s.sHealthCheck)
      .setDesc(s.sHealthCheckDesc);

    healthSetting.settingEl.style.flexWrap = 'wrap';
    healthSetting.controlEl.style.width = '100%';
    healthSetting.controlEl.style.flexDirection = 'column';
    healthSetting.controlEl.style.alignItems = 'stretch';

    const healthTextarea = healthSetting.controlEl.createEl('textarea');
    healthTextarea.value = this.plugin.healthStatus;
    healthTextarea.rows = 4;
    healthTextarea.readOnly = true;
    healthTextarea.style.width = '100%';
    healthTextarea.style.resize = 'vertical';
    healthTextarea.style.fontFamily = 'var(--font-monospace)';
    healthTextarea.style.fontSize = '13px';
    healthTextarea.style.marginBottom = '6px';

    const healthBtnRow = healthSetting.controlEl.createDiv();
    healthBtnRow.style.display = 'flex';
    healthBtnRow.style.justifyContent = 'flex-end';

    const runBtn = healthBtnRow.createEl('button', { text: s.sVerify });
    runBtn.addEventListener('click', async () => {
      healthTextarea.value = 'Running…';
      await this.plugin.triggerHealthCheck();
      healthTextarea.value = this.plugin.healthStatus;
    });
  }
}
