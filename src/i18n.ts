import { App } from 'obsidian';

export interface Strings {
  // Modal
  modalTitle: string;
  languageLabel: string;
  statusRecording: string;
  statusLoadingModel: string;
  statusTranscribing: string;
  statusProofreading: string;
  statusError: string;
  stopButton: string;
  ribbonTooltip: string;
  noticeOpenNote: string;
  noticeMicError: string;
  noticeWhisperError: string;
  // Settings
  sWhisperHeading: string;
  sWhisperPath: string;
  sWhisperPathDesc: string;
  sModel: string;
  sModelDesc: string;
  sRecordingHeading: string;
  sLanguages: string;
  sLanguagesDesc: string;
  sClaudeHeading: string;
  sClaudeEnable: string;
  sClaudeEnableDesc: string;
  sClaudePath: string;
  sClaudePathDesc: string;
  sClaudePrompt: string;
  sClaudePromptDesc: string;
  sClaudeReset: string;
  sDiagnosticsHeading: string;
  sHealthCheck: string;
  sHealthCheckDesc: string;
  sVerify: string;
  // Health check modal
  hModalTitle: string;
  hModalBody: string;
  hModalOk: string;
}

const en: Strings = {
  modalTitle: 'Voice Typing',
  languageLabel: 'Language:',
  statusRecording: '🔴 Recording...',
  statusLoadingModel: '⏳ Loading model...',
  statusTranscribing: '⏳ Transcribing...',
  statusProofreading: '⏳ Proofreading...',
  statusError: '✗ Error:',
  stopButton: 'Stop recording',
  ribbonTooltip: 'Voice Typing',
  noticeOpenNote: 'Open a note first',
  noticeMicError: 'Microphone error:',
  noticeWhisperError: 'Whisper error:',
  sWhisperHeading: 'Whisper',
  sWhisperPath: 'Whisper path',
  sWhisperPathDesc: 'Path to the whisper executable (e.g. whisper or /usr/local/bin/whisper)',
  sModel: 'Model',
  sModelDesc: 'Whisper model used for transcription',
  sRecordingHeading: 'Recording',
  sLanguages: 'Languages',
  sLanguagesDesc: 'Comma-separated language codes shown in the recording dialog (e.g. en,ru,de)',
  sClaudeHeading: 'Claude proofreading',
  sClaudeEnable: 'Enable proofreading',
  sClaudeEnableDesc: 'After transcription, send text to Claude for grammar and spelling correction before inserting',
  sClaudePath: 'Claude path',
  sClaudePathDesc: 'Path to the Claude CLI executable',
  sClaudePrompt: 'Prompt',
  sClaudePromptDesc: 'Instructions sent to Claude together with the transcribed text',
  sClaudeReset: 'Reset to default',
  sDiagnosticsHeading: 'Diagnostics',
  sHealthCheck: 'Health check',
  sHealthCheckDesc: 'Verifies that all required tools are installed and accessible',
  sVerify: 'Verify',
  hModalTitle: '⚠️ Avatar Voice — startup error',
  hModalBody: 'Fix the issues above, then reload the plugin (disable → enable) in Settings → Community Plugins.',
  hModalOk: 'OK',
};

const ru: Strings = {
  modalTitle: 'Голосовой ввод',
  languageLabel: 'Язык:',
  statusRecording: '🔴 Запись...',
  statusLoadingModel: '⏳ Загрузка модели...',
  statusTranscribing: '⏳ Расшифровка...',
  statusProofreading: '⏳ Проверка...',
  statusError: '✗ Ошибка:',
  stopButton: 'Остановить запись',
  ribbonTooltip: 'Голосовой ввод',
  noticeOpenNote: 'Сначала откройте заметку',
  noticeMicError: 'Ошибка микрофона:',
  noticeWhisperError: 'Ошибка Whisper:',
  sWhisperHeading: 'Whisper',
  sWhisperPath: 'Путь к Whisper',
  sWhisperPathDesc: 'Путь к исполняемому файлу whisper',
  sModel: 'Модель',
  sModelDesc: 'Модель Whisper для транскрибации',
  sRecordingHeading: 'Запись',
  sLanguages: 'Языки',
  sLanguagesDesc: 'Коды языков через запятую, отображаемые в диалоге записи (например en,ru,de)',
  sClaudeHeading: 'Проверка через Claude',
  sClaudeEnable: 'Включить проверку',
  sClaudeEnableDesc: 'После расшифровки отправить текст в Claude для исправления грамматики и орфографии',
  sClaudePath: 'Путь к Claude',
  sClaudePathDesc: 'Путь к исполняемому файлу Claude CLI',
  sClaudePrompt: 'Промпт',
  sClaudePromptDesc: 'Инструкции, отправляемые в Claude вместе с расшифрованным текстом',
  sClaudeReset: 'Сбросить',
  sDiagnosticsHeading: 'Диагностика',
  sHealthCheck: 'Проверка системы',
  sHealthCheckDesc: 'Проверяет наличие и доступность необходимых инструментов',
  sVerify: 'Проверить',
  hModalTitle: '⚠️ Avatar Voice — ошибка запуска',
  hModalBody: 'Исправьте проблемы выше, затем перезагрузите плагин (отключите → включите) в Настройки → Сторонние плагины.',
  hModalOk: 'ОК',
};

const de: Strings = {
  modalTitle: 'Spracheingabe',
  languageLabel: 'Sprache:',
  statusRecording: '🔴 Aufnahme...',
  statusLoadingModel: '⏳ Modell wird geladen...',
  statusTranscribing: '⏳ Transkription...',
  statusProofreading: '⏳ Korrektur...',
  statusError: '✗ Fehler:',
  stopButton: 'Aufnahme stoppen',
  ribbonTooltip: 'Spracheingabe',
  noticeOpenNote: 'Bitte zuerst eine Notiz öffnen',
  noticeMicError: 'Mikrofonfehler:',
  noticeWhisperError: 'Whisper-Fehler:',
  sWhisperHeading: 'Whisper',
  sWhisperPath: 'Whisper-Pfad',
  sWhisperPathDesc: 'Pfad zur ausführbaren Whisper-Datei',
  sModel: 'Modell',
  sModelDesc: 'Whisper-Modell für die Transkription',
  sRecordingHeading: 'Aufnahme',
  sLanguages: 'Sprachen',
  sLanguagesDesc: 'Kommagetrennte Sprachcodes im Aufnahmedialog (z.B. en,de,fr)',
  sClaudeHeading: 'Claude-Korrektur',
  sClaudeEnable: 'Korrektur aktivieren',
  sClaudeEnableDesc: 'Nach der Transkription den Text zur Grammatik- und Rechtschreibkorrektur an Claude senden',
  sClaudePath: 'Claude-Pfad',
  sClaudePathDesc: 'Pfad zur ausführbaren Claude-CLI-Datei',
  sClaudePrompt: 'Prompt',
  sClaudePromptDesc: 'Anweisungen, die zusammen mit dem transkribierten Text an Claude gesendet werden',
  sClaudeReset: 'Zurücksetzen',
  sDiagnosticsHeading: 'Diagnose',
  sHealthCheck: 'Systemprüfung',
  sHealthCheckDesc: 'Überprüft, ob alle erforderlichen Tools installiert und zugänglich sind',
  sVerify: 'Prüfen',
  hModalTitle: '⚠️ Avatar Voice — Startfehler',
  hModalBody: 'Beheben Sie die obigen Probleme und laden Sie das Plugin neu (deaktivieren → aktivieren) unter Einstellungen → Community-Plugins.',
  hModalOk: 'OK',
};

const zh: Strings = {
  modalTitle: '语音输入',
  languageLabel: '语言：',
  statusRecording: '🔴 录音中...',
  statusLoadingModel: '⏳ 加载模型...',
  statusTranscribing: '⏳ 转录中...',
  statusProofreading: '⏳ 校对中...',
  statusError: '✗ 错误：',
  stopButton: '停止录音',
  ribbonTooltip: '语音输入',
  noticeOpenNote: '请先打开一个笔记',
  noticeMicError: '麦克风错误：',
  noticeWhisperError: 'Whisper 错误：',
  sWhisperHeading: 'Whisper',
  sWhisperPath: 'Whisper 路径',
  sWhisperPathDesc: 'Whisper 可执行文件的路径',
  sModel: '模型',
  sModelDesc: '用于转录的 Whisper 模型',
  sRecordingHeading: '录音',
  sLanguages: '语言',
  sLanguagesDesc: '录音对话框中显示的语言代码，逗号分隔（例如 en,zh,ru）',
  sClaudeHeading: 'Claude 校对',
  sClaudeEnable: '启用校对',
  sClaudeEnableDesc: '转录后将文本发送给 Claude 进行语法和拼写校正',
  sClaudePath: 'Claude 路径',
  sClaudePathDesc: 'Claude CLI 可执行文件的路径',
  sClaudePrompt: '提示词',
  sClaudePromptDesc: '与转录文本一起发送给 Claude 的说明',
  sClaudeReset: '恢复默认',
  sDiagnosticsHeading: '诊断',
  sHealthCheck: '系统检查',
  sHealthCheckDesc: '验证所有必需的工具是否已安装且可访问',
  sVerify: '检查',
  hModalTitle: '⚠️ Avatar Voice — 启动错误',
  hModalBody: '请修复以上问题，然后在设置 → 社区插件中重新加载插件（禁用 → 启用）。',
  hModalOk: '确定',
};

const fr: Strings = {
  modalTitle: 'Saisie vocale',
  languageLabel: 'Langue :',
  statusRecording: '🔴 Enregistrement...',
  statusLoadingModel: '⏳ Chargement du modèle...',
  statusTranscribing: '⏳ Transcription...',
  statusProofreading: '⏳ Correction...',
  statusError: '✗ Erreur :',
  stopButton: "Arrêter l'enregistrement",
  ribbonTooltip: 'Saisie vocale',
  noticeOpenNote: "Veuillez d'abord ouvrir une note",
  noticeMicError: 'Erreur microphone :',
  noticeWhisperError: 'Erreur Whisper :',
  sWhisperHeading: 'Whisper',
  sWhisperPath: 'Chemin Whisper',
  sWhisperPathDesc: "Chemin vers l'exécutable whisper",
  sModel: 'Modèle',
  sModelDesc: 'Modèle Whisper utilisé pour la transcription',
  sRecordingHeading: 'Enregistrement',
  sLanguages: 'Langues',
  sLanguagesDesc: "Codes de langue séparés par des virgules dans le dialogue d'enregistrement (ex. en,fr,de)",
  sClaudeHeading: 'Correction Claude',
  sClaudeEnable: 'Activer la correction',
  sClaudeEnableDesc: "Après la transcription, envoyer le texte à Claude pour corriger la grammaire et l'orthographe",
  sClaudePath: 'Chemin Claude',
  sClaudePathDesc: "Chemin vers l'exécutable Claude CLI",
  sClaudePrompt: 'Invite',
  sClaudePromptDesc: 'Instructions envoyées à Claude avec le texte transcrit',
  sClaudeReset: 'Réinitialiser',
  sDiagnosticsHeading: 'Diagnostics',
  sHealthCheck: 'Vérification système',
  sHealthCheckDesc: 'Vérifie que tous les outils requis sont installés et accessibles',
  sVerify: 'Vérifier',
  hModalTitle: '⚠️ Avatar Voice — erreur de démarrage',
  hModalBody: 'Corrigez les problèmes ci-dessus, puis rechargez le plugin (désactiver → activer) dans Paramètres → Plugins communautaires.',
  hModalOk: 'OK',
};

const es: Strings = {
  modalTitle: 'Escritura por voz',
  languageLabel: 'Idioma:',
  statusRecording: '🔴 Grabando...',
  statusLoadingModel: '⏳ Cargando modelo...',
  statusTranscribing: '⏳ Transcribiendo...',
  statusProofreading: '⏳ Corrigiendo...',
  statusError: '✗ Error:',
  stopButton: 'Detener grabación',
  ribbonTooltip: 'Escritura por voz',
  noticeOpenNote: 'Primero abre una nota',
  noticeMicError: 'Error de micrófono:',
  noticeWhisperError: 'Error de Whisper:',
  sWhisperHeading: 'Whisper',
  sWhisperPath: 'Ruta de Whisper',
  sWhisperPathDesc: 'Ruta al ejecutable de whisper',
  sModel: 'Modelo',
  sModelDesc: 'Modelo Whisper usado para la transcripción',
  sRecordingHeading: 'Grabación',
  sLanguages: 'Idiomas',
  sLanguagesDesc: 'Códigos de idioma separados por comas en el diálogo de grabación (ej. en,es,fr)',
  sClaudeHeading: 'Corrección con Claude',
  sClaudeEnable: 'Activar corrección',
  sClaudeEnableDesc: 'Tras la transcripción, enviar el texto a Claude para corregir gramática y ortografía',
  sClaudePath: 'Ruta de Claude',
  sClaudePathDesc: 'Ruta al ejecutable de Claude CLI',
  sClaudePrompt: 'Prompt',
  sClaudePromptDesc: 'Instrucciones enviadas a Claude junto con el texto transcrito',
  sClaudeReset: 'Restablecer',
  sDiagnosticsHeading: 'Diagnósticos',
  sHealthCheck: 'Verificación del sistema',
  sHealthCheckDesc: 'Verifica que todas las herramientas requeridas estén instaladas y accesibles',
  sVerify: 'Verificar',
  hModalTitle: '⚠️ Avatar Voice — error de inicio',
  hModalBody: 'Corrige los problemas anteriores y recarga el plugin (desactivar → activar) en Configuración → Plugins de la comunidad.',
  hModalOk: 'OK',
};

const it: Strings = {
  modalTitle: 'Digitazione vocale',
  languageLabel: 'Lingua:',
  statusRecording: '🔴 Registrazione...',
  statusLoadingModel: '⏳ Caricamento modello...',
  statusTranscribing: '⏳ Trascrizione...',
  statusProofreading: '⏳ Correzione...',
  statusError: '✗ Errore:',
  stopButton: 'Interrompi registrazione',
  ribbonTooltip: 'Digitazione vocale',
  noticeOpenNote: 'Apri prima una nota',
  noticeMicError: 'Errore microfono:',
  noticeWhisperError: 'Errore Whisper:',
  sWhisperHeading: 'Whisper',
  sWhisperPath: 'Percorso Whisper',
  sWhisperPathDesc: "Percorso all'eseguibile whisper",
  sModel: 'Modello',
  sModelDesc: 'Modello Whisper usato per la trascrizione',
  sRecordingHeading: 'Registrazione',
  sLanguages: 'Lingue',
  sLanguagesDesc: 'Codici lingua separati da virgola nel dialogo di registrazione (es. en,it,de)',
  sClaudeHeading: 'Correzione con Claude',
  sClaudeEnable: 'Abilita correzione',
  sClaudeEnableDesc: 'Dopo la trascrizione, inviare il testo a Claude per correggere grammatica e ortografia',
  sClaudePath: 'Percorso Claude',
  sClaudePathDesc: "Percorso all'eseguibile Claude CLI",
  sClaudePrompt: 'Prompt',
  sClaudePromptDesc: 'Istruzioni inviate a Claude insieme al testo trascritto',
  sClaudeReset: 'Ripristina',
  sDiagnosticsHeading: 'Diagnostica',
  sHealthCheck: 'Verifica sistema',
  sHealthCheckDesc: 'Verifica che tutti gli strumenti richiesti siano installati e accessibili',
  sVerify: 'Verifica',
  hModalTitle: '⚠️ Avatar Voice — errore di avvio',
  hModalBody: 'Risolvi i problemi sopra, poi ricarica il plugin (disabilita → abilita) in Impostazioni → Plugin della community.',
  hModalOk: 'OK',
};

const pt: Strings = {
  modalTitle: 'Digitação por voz',
  languageLabel: 'Idioma:',
  statusRecording: '🔴 Gravando...',
  statusLoadingModel: '⏳ Carregando modelo...',
  statusTranscribing: '⏳ Transcrevendo...',
  statusProofreading: '⏳ Revisando...',
  statusError: '✗ Erro:',
  stopButton: 'Parar gravação',
  ribbonTooltip: 'Digitação por voz',
  noticeOpenNote: 'Abra uma nota primeiro',
  noticeMicError: 'Erro no microfone:',
  noticeWhisperError: 'Erro no Whisper:',
  sWhisperHeading: 'Whisper',
  sWhisperPath: 'Caminho do Whisper',
  sWhisperPathDesc: 'Caminho para o executável do whisper',
  sModel: 'Modelo',
  sModelDesc: 'Modelo Whisper usado para transcrição',
  sRecordingHeading: 'Gravação',
  sLanguages: 'Idiomas',
  sLanguagesDesc: 'Códigos de idioma separados por vírgula no diálogo de gravação (ex. en,pt,es)',
  sClaudeHeading: 'Revisão com Claude',
  sClaudeEnable: 'Ativar revisão',
  sClaudeEnableDesc: 'Após a transcrição, enviar o texto ao Claude para correção gramatical e ortográfica',
  sClaudePath: 'Caminho do Claude',
  sClaudePathDesc: 'Caminho para o executável do Claude CLI',
  sClaudePrompt: 'Prompt',
  sClaudePromptDesc: 'Instruções enviadas ao Claude junto com o texto transcrito',
  sClaudeReset: 'Redefinir',
  sDiagnosticsHeading: 'Diagnósticos',
  sHealthCheck: 'Verificação do sistema',
  sHealthCheckDesc: 'Verifica se todas as ferramentas necessárias estão instaladas e acessíveis',
  sVerify: 'Verificar',
  hModalTitle: '⚠️ Avatar Voice — erro de inicialização',
  hModalBody: 'Corrija os problemas acima e recarregue o plugin (desativar → ativar) em Configurações → Plugins da comunidade.',
  hModalOk: 'OK',
};

const hi: Strings = {
  modalTitle: 'वॉइस टाइपिंग',
  languageLabel: 'भाषा:',
  statusRecording: '🔴 रिकॉर्डिंग...',
  statusLoadingModel: '⏳ मॉडल लोड हो रहा है...',
  statusTranscribing: '⏳ ट्रांसक्राइब हो रहा है...',
  statusProofreading: '⏳ प्रूफरीडिंग...',
  statusError: '✗ त्रुटि:',
  stopButton: 'रिकॉर्डिंग रोकें',
  ribbonTooltip: 'वॉइस टाइपिंग',
  noticeOpenNote: 'पहले एक नोट खोलें',
  noticeMicError: 'माइक्रोफ़ोन त्रुटि:',
  noticeWhisperError: 'Whisper त्रुटि:',
  sWhisperHeading: 'Whisper',
  sWhisperPath: 'Whisper पथ',
  sWhisperPathDesc: 'Whisper एक्जीक्यूटेबल का पथ',
  sModel: 'मॉडल',
  sModelDesc: 'ट्रांसक्रिप्शन के लिए Whisper मॉडल',
  sRecordingHeading: 'रिकॉर्डिंग',
  sLanguages: 'भाषाएँ',
  sLanguagesDesc: 'रिकॉर्डिंग डायलॉग में दिखाए जाने वाले भाषा कोड, अल्पविराम से अलग (जैसे en,hi,ru)',
  sClaudeHeading: 'Claude प्रूफरीडिंग',
  sClaudeEnable: 'प्रूफरीडिंग सक्षम करें',
  sClaudeEnableDesc: 'ट्रांसक्रिप्शन के बाद व्याकरण और वर्तनी सुधार के लिए Claude को टेक्स्ट भेजें',
  sClaudePath: 'Claude पथ',
  sClaudePathDesc: 'Claude CLI एक्जीक्यूटेबल का पथ',
  sClaudePrompt: 'प्रॉम्प्ट',
  sClaudePromptDesc: 'ट्रांसक्राइब किए गए टेक्स्ट के साथ Claude को भेजे जाने वाले निर्देश',
  sClaudeReset: 'डिफ़ॉल्ट पर रीसेट करें',
  sDiagnosticsHeading: 'डायग्नोस्टिक्स',
  sHealthCheck: 'सिस्टम जाँच',
  sHealthCheckDesc: 'जाँचता है कि सभी आवश्यक टूल इंस्टॉल और सुलभ हैं',
  sVerify: 'जाँचें',
  hModalTitle: '⚠️ Avatar Voice — स्टार्टअप त्रुटि',
  hModalBody: 'ऊपर दी गई समस्याओं को ठीक करें, फिर सेटिंग्स → कम्युनिटी प्लगइन में प्लगइन को पुनः लोड करें।',
  hModalOk: 'ठीक है',
};

const fa: Strings = {
  modalTitle: 'تایپ صوتی',
  languageLabel: 'زبان:',
  statusRecording: '🔴 در حال ضبط...',
  statusLoadingModel: '⏳ در حال بارگذاری مدل...',
  statusTranscribing: '⏳ در حال رونویسی...',
  statusProofreading: '⏳ در حال ویرایش...',
  statusError: '✗ خطا:',
  stopButton: 'توقف ضبط',
  ribbonTooltip: 'تایپ صوتی',
  noticeOpenNote: 'ابتدا یک یادداشت باز کنید',
  noticeMicError: 'خطای میکروفون:',
  noticeWhisperError: 'خطای Whisper:',
  sWhisperHeading: 'Whisper',
  sWhisperPath: 'مسیر Whisper',
  sWhisperPathDesc: 'مسیر فایل اجرایی whisper',
  sModel: 'مدل',
  sModelDesc: 'مدل Whisper برای رونویسی',
  sRecordingHeading: 'ضبط',
  sLanguages: 'زبان‌ها',
  sLanguagesDesc: 'کدهای زبان با کاما جدا شده در پنجره ضبط (مثلاً en,fa,de)',
  sClaudeHeading: 'ویرایش با Claude',
  sClaudeEnable: 'فعال‌سازی ویرایش',
  sClaudeEnableDesc: 'پس از رونویسی، متن را برای تصحیح دستور زبان و املا به Claude ارسال کنید',
  sClaudePath: 'مسیر Claude',
  sClaudePathDesc: 'مسیر فایل اجرایی Claude CLI',
  sClaudePrompt: 'پرامپت',
  sClaudePromptDesc: 'دستورالعمل‌هایی که همراه با متن رونویسی شده به Claude ارسال می‌شود',
  sClaudeReset: 'بازنشانی',
  sDiagnosticsHeading: 'تشخیص',
  sHealthCheck: 'بررسی سیستم',
  sHealthCheckDesc: 'تأیید می‌کند که تمام ابزارهای مورد نیاز نصب و قابل دسترسی هستند',
  sVerify: 'بررسی',
  hModalTitle: '⚠️ Avatar Voice — خطای راه‌اندازی',
  hModalBody: 'مشکلات بالا را برطرف کنید، سپس افزونه را در تنظیمات → افزونه‌های جامعه مجدداً بارگذاری کنید.',
  hModalOk: 'باشه',
};

const TRANSLATIONS: Record<string, Strings> = { en, ru, de, zh, fr, es, it, pt, hi, fa };

function getObsidianLocale(app: App): string {
  // 1. vault config (.obsidian/app.json → lang field)
  const configLang = (app as any).vault?.config?.lang;
  if (configLang && typeof configLang === 'string') return configLang;

  // 2. moment locale — Obsidian sets this when the language changes
  try {
    const ml = (window as any).moment?.locale?.();
    if (ml && typeof ml === 'string' && ml.length >= 2) return ml;
  } catch {}

  return 'en';
}

function resolveLocale(locale: string): string {
  const lower = locale.toLowerCase();
  if (TRANSLATIONS[lower]) return lower;
  const base = lower.split('-')[0];
  if (TRANSLATIONS[base]) return base;
  // Handle zh-cn, zh-tw → zh
  if (lower.startsWith('zh')) return 'zh';
  // Handle pt-br → pt
  if (lower.startsWith('pt')) return 'pt';
  return 'en';
}

export function getStrings(app: App): Strings {
  const locale = getObsidianLocale(app);
  return TRANSLATIONS[resolveLocale(locale)];
}
