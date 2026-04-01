export const WHISPER_MODELS = ['turbo', 'base', 'small', 'large'];

export const DEFAULT_CLAUDE_PROMPT =
  'Proofread the following transcribed speech. Fix grammar, punctuation and spelling. ' +
  'Return only the corrected text, no explanations, no quotes.';

export interface AvatarVoiceSettings {
  whisperPath: string;
  whisperModel: string;
  languages: string;
  lastLanguage: string;
  claudeEnabled: boolean;
  claudePath: string;
  claudePrompt: string;
}

export const DEFAULT_SETTINGS: AvatarVoiceSettings = {
  whisperPath: 'whisper',
  whisperModel: 'turbo',
  languages: 'en,ru',
  lastLanguage: 'en',
  claudeEnabled: false,
  claudePath: 'claude',
  claudePrompt: DEFAULT_CLAUDE_PROMPT,
};
