"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => AvatarVoicePlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian4 = require("obsidian");

// src/settings.ts
var WHISPER_MODELS = ["turbo", "base", "small", "large"];
var DEFAULT_CLAUDE_PROMPT = "Proofread the following transcribed speech. Fix grammar, punctuation and spelling. Return only the corrected text, no explanations, no quotes.";
var DEFAULT_SETTINGS = {
  whisperPath: "whisper",
  whisperModel: "turbo",
  languages: "en,ru",
  lastLanguage: "en",
  claudeEnabled: false,
  claudePath: "claude",
  claudePrompt: DEFAULT_CLAUDE_PROMPT
};

// src/SettingsTab.ts
var import_obsidian = require("obsidian");

// src/i18n.ts
var en = {
  modalTitle: "Voice Typing",
  languageLabel: "Language:",
  statusRecording: "\u{1F534} Recording...",
  statusLoadingModel: "\u23F3 Loading model...",
  statusTranscribing: "\u23F3 Transcribing...",
  statusProofreading: "\u23F3 Proofreading...",
  statusError: "\u2717 Error:",
  stopButton: "Stop recording",
  ribbonTooltip: "Voice Typing",
  noticeOpenNote: "Open a note first",
  noticeMicError: "Microphone error:",
  noticeWhisperError: "Whisper error:",
  sWhisperHeading: "Whisper",
  sWhisperPath: "Whisper path",
  sWhisperPathDesc: "Path to the whisper executable (e.g. whisper or /usr/local/bin/whisper)",
  sModel: "Model",
  sModelDesc: "Whisper model used for transcription",
  sRecordingHeading: "Recording",
  sLanguages: "Languages",
  sLanguagesDesc: "Comma-separated language codes shown in the recording dialog (e.g. en,ru,de)",
  sClaudeHeading: "Claude proofreading",
  sClaudeEnable: "Enable proofreading",
  sClaudeEnableDesc: "After transcription, send text to Claude for grammar and spelling correction before inserting",
  sClaudePath: "Claude path",
  sClaudePathDesc: "Path to the Claude CLI executable",
  sClaudePrompt: "Prompt",
  sClaudePromptDesc: "Instructions sent to Claude together with the transcribed text",
  sClaudeReset: "Reset to default",
  sDiagnosticsHeading: "Diagnostics",
  sHealthCheck: "Health check",
  sHealthCheckDesc: "Verifies that all required tools are installed and accessible",
  sVerify: "Verify",
  hModalTitle: "\u26A0\uFE0F Avatar Voice \u2014 startup error",
  hModalBody: "Fix the issues above, then reload the plugin (disable \u2192 enable) in Settings \u2192 Community Plugins.",
  hModalOk: "OK"
};
var ru = {
  modalTitle: "\u0413\u043E\u043B\u043E\u0441\u043E\u0432\u043E\u0439 \u0432\u0432\u043E\u0434",
  languageLabel: "\u042F\u0437\u044B\u043A:",
  statusRecording: "\u{1F534} \u0417\u0430\u043F\u0438\u0441\u044C...",
  statusLoadingModel: "\u23F3 \u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043C\u043E\u0434\u0435\u043B\u0438...",
  statusTranscribing: "\u23F3 \u0420\u0430\u0441\u0448\u0438\u0444\u0440\u043E\u0432\u043A\u0430...",
  statusProofreading: "\u23F3 \u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430...",
  statusError: "\u2717 \u041E\u0448\u0438\u0431\u043A\u0430:",
  stopButton: "\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C",
  ribbonTooltip: "\u0413\u043E\u043B\u043E\u0441\u043E\u0432\u043E\u0439 \u0432\u0432\u043E\u0434",
  noticeOpenNote: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0437\u0430\u043C\u0435\u0442\u043A\u0443",
  noticeMicError: "\u041E\u0448\u0438\u0431\u043A\u0430 \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D\u0430:",
  noticeWhisperError: "\u041E\u0448\u0438\u0431\u043A\u0430 Whisper:",
  sWhisperHeading: "Whisper",
  sWhisperPath: "\u041F\u0443\u0442\u044C \u043A Whisper",
  sWhisperPathDesc: "\u041F\u0443\u0442\u044C \u043A \u0438\u0441\u043F\u043E\u043B\u043D\u044F\u0435\u043C\u043E\u043C\u0443 \u0444\u0430\u0439\u043B\u0443 whisper",
  sModel: "\u041C\u043E\u0434\u0435\u043B\u044C",
  sModelDesc: "\u041C\u043E\u0434\u0435\u043B\u044C Whisper \u0434\u043B\u044F \u0442\u0440\u0430\u043D\u0441\u043A\u0440\u0438\u0431\u0430\u0446\u0438\u0438",
  sRecordingHeading: "\u0417\u0430\u043F\u0438\u0441\u044C",
  sLanguages: "\u042F\u0437\u044B\u043A\u0438",
  sLanguagesDesc: "\u041A\u043E\u0434\u044B \u044F\u0437\u044B\u043A\u043E\u0432 \u0447\u0435\u0440\u0435\u0437 \u0437\u0430\u043F\u044F\u0442\u0443\u044E, \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0430\u0435\u043C\u044B\u0435 \u0432 \u0434\u0438\u0430\u043B\u043E\u0433\u0435 \u0437\u0430\u043F\u0438\u0441\u0438 (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 en,ru,de)",
  sClaudeHeading: "\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0447\u0435\u0440\u0435\u0437 Claude",
  sClaudeEnable: "\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443",
  sClaudeEnableDesc: "\u041F\u043E\u0441\u043B\u0435 \u0440\u0430\u0441\u0448\u0438\u0444\u0440\u043E\u0432\u043A\u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0442\u0435\u043A\u0441\u0442 \u0432 Claude \u0434\u043B\u044F \u0438\u0441\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u0433\u0440\u0430\u043C\u043C\u0430\u0442\u0438\u043A\u0438 \u0438 \u043E\u0440\u0444\u043E\u0433\u0440\u0430\u0444\u0438\u0438",
  sClaudePath: "\u041F\u0443\u0442\u044C \u043A Claude",
  sClaudePathDesc: "\u041F\u0443\u0442\u044C \u043A \u0438\u0441\u043F\u043E\u043B\u043D\u044F\u0435\u043C\u043E\u043C\u0443 \u0444\u0430\u0439\u043B\u0443 Claude CLI",
  sClaudePrompt: "\u041F\u0440\u043E\u043C\u043F\u0442",
  sClaudePromptDesc: "\u0418\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0438, \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u043C\u044B\u0435 \u0432 Claude \u0432\u043C\u0435\u0441\u0442\u0435 \u0441 \u0440\u0430\u0441\u0448\u0438\u0444\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u043C \u0442\u0435\u043A\u0441\u0442\u043E\u043C",
  sClaudeReset: "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C",
  sDiagnosticsHeading: "\u0414\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0430",
  sHealthCheck: "\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0441\u0438\u0441\u0442\u0435\u043C\u044B",
  sHealthCheckDesc: "\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442 \u043D\u0430\u043B\u0438\u0447\u0438\u0435 \u0438 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442\u044C \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u044B\u0445 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432",
  sVerify: "\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C",
  hModalTitle: "\u26A0\uFE0F Avatar Voice \u2014 \u043E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u043F\u0443\u0441\u043A\u0430",
  hModalBody: "\u0418\u0441\u043F\u0440\u0430\u0432\u044C\u0442\u0435 \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u044B \u0432\u044B\u0448\u0435, \u0437\u0430\u0442\u0435\u043C \u043F\u0435\u0440\u0435\u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 \u043F\u043B\u0430\u0433\u0438\u043D (\u043E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u2192 \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u0435) \u0432 \u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u2192 \u0421\u0442\u043E\u0440\u043E\u043D\u043D\u0438\u0435 \u043F\u043B\u0430\u0433\u0438\u043D\u044B.",
  hModalOk: "\u041E\u041A"
};
var de = {
  modalTitle: "Spracheingabe",
  languageLabel: "Sprache:",
  statusRecording: "\u{1F534} Aufnahme...",
  statusLoadingModel: "\u23F3 Modell wird geladen...",
  statusTranscribing: "\u23F3 Transkription...",
  statusProofreading: "\u23F3 Korrektur...",
  statusError: "\u2717 Fehler:",
  stopButton: "Aufnahme stoppen",
  ribbonTooltip: "Spracheingabe",
  noticeOpenNote: "Bitte zuerst eine Notiz \xF6ffnen",
  noticeMicError: "Mikrofonfehler:",
  noticeWhisperError: "Whisper-Fehler:",
  sWhisperHeading: "Whisper",
  sWhisperPath: "Whisper-Pfad",
  sWhisperPathDesc: "Pfad zur ausf\xFChrbaren Whisper-Datei",
  sModel: "Modell",
  sModelDesc: "Whisper-Modell f\xFCr die Transkription",
  sRecordingHeading: "Aufnahme",
  sLanguages: "Sprachen",
  sLanguagesDesc: "Kommagetrennte Sprachcodes im Aufnahmedialog (z.B. en,de,fr)",
  sClaudeHeading: "Claude-Korrektur",
  sClaudeEnable: "Korrektur aktivieren",
  sClaudeEnableDesc: "Nach der Transkription den Text zur Grammatik- und Rechtschreibkorrektur an Claude senden",
  sClaudePath: "Claude-Pfad",
  sClaudePathDesc: "Pfad zur ausf\xFChrbaren Claude-CLI-Datei",
  sClaudePrompt: "Prompt",
  sClaudePromptDesc: "Anweisungen, die zusammen mit dem transkribierten Text an Claude gesendet werden",
  sClaudeReset: "Zur\xFCcksetzen",
  sDiagnosticsHeading: "Diagnose",
  sHealthCheck: "Systempr\xFCfung",
  sHealthCheckDesc: "\xDCberpr\xFCft, ob alle erforderlichen Tools installiert und zug\xE4nglich sind",
  sVerify: "Pr\xFCfen",
  hModalTitle: "\u26A0\uFE0F Avatar Voice \u2014 Startfehler",
  hModalBody: "Beheben Sie die obigen Probleme und laden Sie das Plugin neu (deaktivieren \u2192 aktivieren) unter Einstellungen \u2192 Community-Plugins.",
  hModalOk: "OK"
};
var zh = {
  modalTitle: "\u8BED\u97F3\u8F93\u5165",
  languageLabel: "\u8BED\u8A00\uFF1A",
  statusRecording: "\u{1F534} \u5F55\u97F3\u4E2D...",
  statusLoadingModel: "\u23F3 \u52A0\u8F7D\u6A21\u578B...",
  statusTranscribing: "\u23F3 \u8F6C\u5F55\u4E2D...",
  statusProofreading: "\u23F3 \u6821\u5BF9\u4E2D...",
  statusError: "\u2717 \u9519\u8BEF\uFF1A",
  stopButton: "\u505C\u6B62\u5F55\u97F3",
  ribbonTooltip: "\u8BED\u97F3\u8F93\u5165",
  noticeOpenNote: "\u8BF7\u5148\u6253\u5F00\u4E00\u4E2A\u7B14\u8BB0",
  noticeMicError: "\u9EA6\u514B\u98CE\u9519\u8BEF\uFF1A",
  noticeWhisperError: "Whisper \u9519\u8BEF\uFF1A",
  sWhisperHeading: "Whisper",
  sWhisperPath: "Whisper \u8DEF\u5F84",
  sWhisperPathDesc: "Whisper \u53EF\u6267\u884C\u6587\u4EF6\u7684\u8DEF\u5F84",
  sModel: "\u6A21\u578B",
  sModelDesc: "\u7528\u4E8E\u8F6C\u5F55\u7684 Whisper \u6A21\u578B",
  sRecordingHeading: "\u5F55\u97F3",
  sLanguages: "\u8BED\u8A00",
  sLanguagesDesc: "\u5F55\u97F3\u5BF9\u8BDD\u6846\u4E2D\u663E\u793A\u7684\u8BED\u8A00\u4EE3\u7801\uFF0C\u9017\u53F7\u5206\u9694\uFF08\u4F8B\u5982 en,zh,ru\uFF09",
  sClaudeHeading: "Claude \u6821\u5BF9",
  sClaudeEnable: "\u542F\u7528\u6821\u5BF9",
  sClaudeEnableDesc: "\u8F6C\u5F55\u540E\u5C06\u6587\u672C\u53D1\u9001\u7ED9 Claude \u8FDB\u884C\u8BED\u6CD5\u548C\u62FC\u5199\u6821\u6B63",
  sClaudePath: "Claude \u8DEF\u5F84",
  sClaudePathDesc: "Claude CLI \u53EF\u6267\u884C\u6587\u4EF6\u7684\u8DEF\u5F84",
  sClaudePrompt: "\u63D0\u793A\u8BCD",
  sClaudePromptDesc: "\u4E0E\u8F6C\u5F55\u6587\u672C\u4E00\u8D77\u53D1\u9001\u7ED9 Claude \u7684\u8BF4\u660E",
  sClaudeReset: "\u6062\u590D\u9ED8\u8BA4",
  sDiagnosticsHeading: "\u8BCA\u65AD",
  sHealthCheck: "\u7CFB\u7EDF\u68C0\u67E5",
  sHealthCheckDesc: "\u9A8C\u8BC1\u6240\u6709\u5FC5\u9700\u7684\u5DE5\u5177\u662F\u5426\u5DF2\u5B89\u88C5\u4E14\u53EF\u8BBF\u95EE",
  sVerify: "\u68C0\u67E5",
  hModalTitle: "\u26A0\uFE0F Avatar Voice \u2014 \u542F\u52A8\u9519\u8BEF",
  hModalBody: "\u8BF7\u4FEE\u590D\u4EE5\u4E0A\u95EE\u9898\uFF0C\u7136\u540E\u5728\u8BBE\u7F6E \u2192 \u793E\u533A\u63D2\u4EF6\u4E2D\u91CD\u65B0\u52A0\u8F7D\u63D2\u4EF6\uFF08\u7981\u7528 \u2192 \u542F\u7528\uFF09\u3002",
  hModalOk: "\u786E\u5B9A"
};
var fr = {
  modalTitle: "Saisie vocale",
  languageLabel: "Langue :",
  statusRecording: "\u{1F534} Enregistrement...",
  statusLoadingModel: "\u23F3 Chargement du mod\xE8le...",
  statusTranscribing: "\u23F3 Transcription...",
  statusProofreading: "\u23F3 Correction...",
  statusError: "\u2717 Erreur :",
  stopButton: "Arr\xEAter l'enregistrement",
  ribbonTooltip: "Saisie vocale",
  noticeOpenNote: "Veuillez d'abord ouvrir une note",
  noticeMicError: "Erreur microphone :",
  noticeWhisperError: "Erreur Whisper :",
  sWhisperHeading: "Whisper",
  sWhisperPath: "Chemin Whisper",
  sWhisperPathDesc: "Chemin vers l'ex\xE9cutable whisper",
  sModel: "Mod\xE8le",
  sModelDesc: "Mod\xE8le Whisper utilis\xE9 pour la transcription",
  sRecordingHeading: "Enregistrement",
  sLanguages: "Langues",
  sLanguagesDesc: "Codes de langue s\xE9par\xE9s par des virgules dans le dialogue d'enregistrement (ex. en,fr,de)",
  sClaudeHeading: "Correction Claude",
  sClaudeEnable: "Activer la correction",
  sClaudeEnableDesc: "Apr\xE8s la transcription, envoyer le texte \xE0 Claude pour corriger la grammaire et l'orthographe",
  sClaudePath: "Chemin Claude",
  sClaudePathDesc: "Chemin vers l'ex\xE9cutable Claude CLI",
  sClaudePrompt: "Invite",
  sClaudePromptDesc: "Instructions envoy\xE9es \xE0 Claude avec le texte transcrit",
  sClaudeReset: "R\xE9initialiser",
  sDiagnosticsHeading: "Diagnostics",
  sHealthCheck: "V\xE9rification syst\xE8me",
  sHealthCheckDesc: "V\xE9rifie que tous les outils requis sont install\xE9s et accessibles",
  sVerify: "V\xE9rifier",
  hModalTitle: "\u26A0\uFE0F Avatar Voice \u2014 erreur de d\xE9marrage",
  hModalBody: "Corrigez les probl\xE8mes ci-dessus, puis rechargez le plugin (d\xE9sactiver \u2192 activer) dans Param\xE8tres \u2192 Plugins communautaires.",
  hModalOk: "OK"
};
var es = {
  modalTitle: "Escritura por voz",
  languageLabel: "Idioma:",
  statusRecording: "\u{1F534} Grabando...",
  statusLoadingModel: "\u23F3 Cargando modelo...",
  statusTranscribing: "\u23F3 Transcribiendo...",
  statusProofreading: "\u23F3 Corrigiendo...",
  statusError: "\u2717 Error:",
  stopButton: "Detener grabaci\xF3n",
  ribbonTooltip: "Escritura por voz",
  noticeOpenNote: "Primero abre una nota",
  noticeMicError: "Error de micr\xF3fono:",
  noticeWhisperError: "Error de Whisper:",
  sWhisperHeading: "Whisper",
  sWhisperPath: "Ruta de Whisper",
  sWhisperPathDesc: "Ruta al ejecutable de whisper",
  sModel: "Modelo",
  sModelDesc: "Modelo Whisper usado para la transcripci\xF3n",
  sRecordingHeading: "Grabaci\xF3n",
  sLanguages: "Idiomas",
  sLanguagesDesc: "C\xF3digos de idioma separados por comas en el di\xE1logo de grabaci\xF3n (ej. en,es,fr)",
  sClaudeHeading: "Correcci\xF3n con Claude",
  sClaudeEnable: "Activar correcci\xF3n",
  sClaudeEnableDesc: "Tras la transcripci\xF3n, enviar el texto a Claude para corregir gram\xE1tica y ortograf\xEDa",
  sClaudePath: "Ruta de Claude",
  sClaudePathDesc: "Ruta al ejecutable de Claude CLI",
  sClaudePrompt: "Prompt",
  sClaudePromptDesc: "Instrucciones enviadas a Claude junto con el texto transcrito",
  sClaudeReset: "Restablecer",
  sDiagnosticsHeading: "Diagn\xF3sticos",
  sHealthCheck: "Verificaci\xF3n del sistema",
  sHealthCheckDesc: "Verifica que todas las herramientas requeridas est\xE9n instaladas y accesibles",
  sVerify: "Verificar",
  hModalTitle: "\u26A0\uFE0F Avatar Voice \u2014 error de inicio",
  hModalBody: "Corrige los problemas anteriores y recarga el plugin (desactivar \u2192 activar) en Configuraci\xF3n \u2192 Plugins de la comunidad.",
  hModalOk: "OK"
};
var it = {
  modalTitle: "Digitazione vocale",
  languageLabel: "Lingua:",
  statusRecording: "\u{1F534} Registrazione...",
  statusLoadingModel: "\u23F3 Caricamento modello...",
  statusTranscribing: "\u23F3 Trascrizione...",
  statusProofreading: "\u23F3 Correzione...",
  statusError: "\u2717 Errore:",
  stopButton: "Interrompi registrazione",
  ribbonTooltip: "Digitazione vocale",
  noticeOpenNote: "Apri prima una nota",
  noticeMicError: "Errore microfono:",
  noticeWhisperError: "Errore Whisper:",
  sWhisperHeading: "Whisper",
  sWhisperPath: "Percorso Whisper",
  sWhisperPathDesc: "Percorso all'eseguibile whisper",
  sModel: "Modello",
  sModelDesc: "Modello Whisper usato per la trascrizione",
  sRecordingHeading: "Registrazione",
  sLanguages: "Lingue",
  sLanguagesDesc: "Codici lingua separati da virgola nel dialogo di registrazione (es. en,it,de)",
  sClaudeHeading: "Correzione con Claude",
  sClaudeEnable: "Abilita correzione",
  sClaudeEnableDesc: "Dopo la trascrizione, inviare il testo a Claude per correggere grammatica e ortografia",
  sClaudePath: "Percorso Claude",
  sClaudePathDesc: "Percorso all'eseguibile Claude CLI",
  sClaudePrompt: "Prompt",
  sClaudePromptDesc: "Istruzioni inviate a Claude insieme al testo trascritto",
  sClaudeReset: "Ripristina",
  sDiagnosticsHeading: "Diagnostica",
  sHealthCheck: "Verifica sistema",
  sHealthCheckDesc: "Verifica che tutti gli strumenti richiesti siano installati e accessibili",
  sVerify: "Verifica",
  hModalTitle: "\u26A0\uFE0F Avatar Voice \u2014 errore di avvio",
  hModalBody: "Risolvi i problemi sopra, poi ricarica il plugin (disabilita \u2192 abilita) in Impostazioni \u2192 Plugin della community.",
  hModalOk: "OK"
};
var pt = {
  modalTitle: "Digita\xE7\xE3o por voz",
  languageLabel: "Idioma:",
  statusRecording: "\u{1F534} Gravando...",
  statusLoadingModel: "\u23F3 Carregando modelo...",
  statusTranscribing: "\u23F3 Transcrevendo...",
  statusProofreading: "\u23F3 Revisando...",
  statusError: "\u2717 Erro:",
  stopButton: "Parar grava\xE7\xE3o",
  ribbonTooltip: "Digita\xE7\xE3o por voz",
  noticeOpenNote: "Abra uma nota primeiro",
  noticeMicError: "Erro no microfone:",
  noticeWhisperError: "Erro no Whisper:",
  sWhisperHeading: "Whisper",
  sWhisperPath: "Caminho do Whisper",
  sWhisperPathDesc: "Caminho para o execut\xE1vel do whisper",
  sModel: "Modelo",
  sModelDesc: "Modelo Whisper usado para transcri\xE7\xE3o",
  sRecordingHeading: "Grava\xE7\xE3o",
  sLanguages: "Idiomas",
  sLanguagesDesc: "C\xF3digos de idioma separados por v\xEDrgula no di\xE1logo de grava\xE7\xE3o (ex. en,pt,es)",
  sClaudeHeading: "Revis\xE3o com Claude",
  sClaudeEnable: "Ativar revis\xE3o",
  sClaudeEnableDesc: "Ap\xF3s a transcri\xE7\xE3o, enviar o texto ao Claude para corre\xE7\xE3o gramatical e ortogr\xE1fica",
  sClaudePath: "Caminho do Claude",
  sClaudePathDesc: "Caminho para o execut\xE1vel do Claude CLI",
  sClaudePrompt: "Prompt",
  sClaudePromptDesc: "Instru\xE7\xF5es enviadas ao Claude junto com o texto transcrito",
  sClaudeReset: "Redefinir",
  sDiagnosticsHeading: "Diagn\xF3sticos",
  sHealthCheck: "Verifica\xE7\xE3o do sistema",
  sHealthCheckDesc: "Verifica se todas as ferramentas necess\xE1rias est\xE3o instaladas e acess\xEDveis",
  sVerify: "Verificar",
  hModalTitle: "\u26A0\uFE0F Avatar Voice \u2014 erro de inicializa\xE7\xE3o",
  hModalBody: "Corrija os problemas acima e recarregue o plugin (desativar \u2192 ativar) em Configura\xE7\xF5es \u2192 Plugins da comunidade.",
  hModalOk: "OK"
};
var hi = {
  modalTitle: "\u0935\u0949\u0907\u0938 \u091F\u093E\u0907\u092A\u093F\u0902\u0917",
  languageLabel: "\u092D\u093E\u0937\u093E:",
  statusRecording: "\u{1F534} \u0930\u093F\u0915\u0949\u0930\u094D\u0921\u093F\u0902\u0917...",
  statusLoadingModel: "\u23F3 \u092E\u0949\u0921\u0932 \u0932\u094B\u0921 \u0939\u094B \u0930\u0939\u093E \u0939\u0948...",
  statusTranscribing: "\u23F3 \u091F\u094D\u0930\u093E\u0902\u0938\u0915\u094D\u0930\u093E\u0907\u092C \u0939\u094B \u0930\u0939\u093E \u0939\u0948...",
  statusProofreading: "\u23F3 \u092A\u094D\u0930\u0942\u092B\u0930\u0940\u0921\u093F\u0902\u0917...",
  statusError: "\u2717 \u0924\u094D\u0930\u0941\u091F\u093F:",
  stopButton: "\u0930\u093F\u0915\u0949\u0930\u094D\u0921\u093F\u0902\u0917 \u0930\u094B\u0915\u0947\u0902",
  ribbonTooltip: "\u0935\u0949\u0907\u0938 \u091F\u093E\u0907\u092A\u093F\u0902\u0917",
  noticeOpenNote: "\u092A\u0939\u0932\u0947 \u090F\u0915 \u0928\u094B\u091F \u0916\u094B\u0932\u0947\u0902",
  noticeMicError: "\u092E\u093E\u0907\u0915\u094D\u0930\u094B\u092B\u093C\u094B\u0928 \u0924\u094D\u0930\u0941\u091F\u093F:",
  noticeWhisperError: "Whisper \u0924\u094D\u0930\u0941\u091F\u093F:",
  sWhisperHeading: "Whisper",
  sWhisperPath: "Whisper \u092A\u0925",
  sWhisperPathDesc: "Whisper \u090F\u0915\u094D\u091C\u0940\u0915\u094D\u092F\u0942\u091F\u0947\u092C\u0932 \u0915\u093E \u092A\u0925",
  sModel: "\u092E\u0949\u0921\u0932",
  sModelDesc: "\u091F\u094D\u0930\u093E\u0902\u0938\u0915\u094D\u0930\u093F\u092A\u094D\u0936\u0928 \u0915\u0947 \u0932\u093F\u090F Whisper \u092E\u0949\u0921\u0932",
  sRecordingHeading: "\u0930\u093F\u0915\u0949\u0930\u094D\u0921\u093F\u0902\u0917",
  sLanguages: "\u092D\u093E\u0937\u093E\u090F\u0901",
  sLanguagesDesc: "\u0930\u093F\u0915\u0949\u0930\u094D\u0921\u093F\u0902\u0917 \u0921\u093E\u092F\u0932\u0949\u0917 \u092E\u0947\u0902 \u0926\u093F\u0916\u093E\u090F \u091C\u093E\u0928\u0947 \u0935\u093E\u0932\u0947 \u092D\u093E\u0937\u093E \u0915\u094B\u0921, \u0905\u0932\u094D\u092A\u0935\u093F\u0930\u093E\u092E \u0938\u0947 \u0905\u0932\u0917 (\u091C\u0948\u0938\u0947 en,hi,ru)",
  sClaudeHeading: "Claude \u092A\u094D\u0930\u0942\u092B\u0930\u0940\u0921\u093F\u0902\u0917",
  sClaudeEnable: "\u092A\u094D\u0930\u0942\u092B\u0930\u0940\u0921\u093F\u0902\u0917 \u0938\u0915\u094D\u0937\u092E \u0915\u0930\u0947\u0902",
  sClaudeEnableDesc: "\u091F\u094D\u0930\u093E\u0902\u0938\u0915\u094D\u0930\u093F\u092A\u094D\u0936\u0928 \u0915\u0947 \u092C\u093E\u0926 \u0935\u094D\u092F\u093E\u0915\u0930\u0923 \u0914\u0930 \u0935\u0930\u094D\u0924\u0928\u0940 \u0938\u0941\u0927\u093E\u0930 \u0915\u0947 \u0932\u093F\u090F Claude \u0915\u094B \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u092D\u0947\u091C\u0947\u0902",
  sClaudePath: "Claude \u092A\u0925",
  sClaudePathDesc: "Claude CLI \u090F\u0915\u094D\u091C\u0940\u0915\u094D\u092F\u0942\u091F\u0947\u092C\u0932 \u0915\u093E \u092A\u0925",
  sClaudePrompt: "\u092A\u094D\u0930\u0949\u092E\u094D\u092A\u094D\u091F",
  sClaudePromptDesc: "\u091F\u094D\u0930\u093E\u0902\u0938\u0915\u094D\u0930\u093E\u0907\u092C \u0915\u093F\u090F \u0917\u090F \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0915\u0947 \u0938\u093E\u0925 Claude \u0915\u094B \u092D\u0947\u091C\u0947 \u091C\u093E\u0928\u0947 \u0935\u093E\u0932\u0947 \u0928\u093F\u0930\u094D\u0926\u0947\u0936",
  sClaudeReset: "\u0921\u093F\u092B\u093C\u0949\u0932\u094D\u091F \u092A\u0930 \u0930\u0940\u0938\u0947\u091F \u0915\u0930\u0947\u0902",
  sDiagnosticsHeading: "\u0921\u093E\u092F\u0917\u094D\u0928\u094B\u0938\u094D\u091F\u093F\u0915\u094D\u0938",
  sHealthCheck: "\u0938\u093F\u0938\u094D\u091F\u092E \u091C\u093E\u0901\u091A",
  sHealthCheckDesc: "\u091C\u093E\u0901\u091A\u0924\u093E \u0939\u0948 \u0915\u093F \u0938\u092D\u0940 \u0906\u0935\u0936\u094D\u092F\u0915 \u091F\u0942\u0932 \u0907\u0902\u0938\u094D\u091F\u0949\u0932 \u0914\u0930 \u0938\u0941\u0932\u092D \u0939\u0948\u0902",
  sVerify: "\u091C\u093E\u0901\u091A\u0947\u0902",
  hModalTitle: "\u26A0\uFE0F Avatar Voice \u2014 \u0938\u094D\u091F\u093E\u0930\u094D\u091F\u0905\u092A \u0924\u094D\u0930\u0941\u091F\u093F",
  hModalBody: "\u090A\u092A\u0930 \u0926\u0940 \u0917\u0908 \u0938\u092E\u0938\u094D\u092F\u093E\u0913\u0902 \u0915\u094B \u0920\u0940\u0915 \u0915\u0930\u0947\u0902, \u092B\u093F\u0930 \u0938\u0947\u091F\u093F\u0902\u0917\u094D\u0938 \u2192 \u0915\u092E\u094D\u092F\u0941\u0928\u093F\u091F\u0940 \u092A\u094D\u0932\u0917\u0907\u0928 \u092E\u0947\u0902 \u092A\u094D\u0932\u0917\u0907\u0928 \u0915\u094B \u092A\u0941\u0928\u0903 \u0932\u094B\u0921 \u0915\u0930\u0947\u0902\u0964",
  hModalOk: "\u0920\u0940\u0915 \u0939\u0948"
};
var fa = {
  modalTitle: "\u062A\u0627\u06CC\u067E \u0635\u0648\u062A\u06CC",
  languageLabel: "\u0632\u0628\u0627\u0646:",
  statusRecording: "\u{1F534} \u062F\u0631 \u062D\u0627\u0644 \u0636\u0628\u0637...",
  statusLoadingModel: "\u23F3 \u062F\u0631 \u062D\u0627\u0644 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u0645\u062F\u0644...",
  statusTranscribing: "\u23F3 \u062F\u0631 \u062D\u0627\u0644 \u0631\u0648\u0646\u0648\u06CC\u0633\u06CC...",
  statusProofreading: "\u23F3 \u062F\u0631 \u062D\u0627\u0644 \u0648\u06CC\u0631\u0627\u06CC\u0634...",
  statusError: "\u2717 \u062E\u0637\u0627:",
  stopButton: "\u062A\u0648\u0642\u0641 \u0636\u0628\u0637",
  ribbonTooltip: "\u062A\u0627\u06CC\u067E \u0635\u0648\u062A\u06CC",
  noticeOpenNote: "\u0627\u0628\u062A\u062F\u0627 \u06CC\u06A9 \u06CC\u0627\u062F\u062F\u0627\u0634\u062A \u0628\u0627\u0632 \u06A9\u0646\u06CC\u062F",
  noticeMicError: "\u062E\u0637\u0627\u06CC \u0645\u06CC\u06A9\u0631\u0648\u0641\u0648\u0646:",
  noticeWhisperError: "\u062E\u0637\u0627\u06CC Whisper:",
  sWhisperHeading: "Whisper",
  sWhisperPath: "\u0645\u0633\u06CC\u0631 Whisper",
  sWhisperPathDesc: "\u0645\u0633\u06CC\u0631 \u0641\u0627\u06CC\u0644 \u0627\u062C\u0631\u0627\u06CC\u06CC whisper",
  sModel: "\u0645\u062F\u0644",
  sModelDesc: "\u0645\u062F\u0644 Whisper \u0628\u0631\u0627\u06CC \u0631\u0648\u0646\u0648\u06CC\u0633\u06CC",
  sRecordingHeading: "\u0636\u0628\u0637",
  sLanguages: "\u0632\u0628\u0627\u0646\u200C\u0647\u0627",
  sLanguagesDesc: "\u06A9\u062F\u0647\u0627\u06CC \u0632\u0628\u0627\u0646 \u0628\u0627 \u06A9\u0627\u0645\u0627 \u062C\u062F\u0627 \u0634\u062F\u0647 \u062F\u0631 \u067E\u0646\u062C\u0631\u0647 \u0636\u0628\u0637 (\u0645\u062B\u0644\u0627\u064B en,fa,de)",
  sClaudeHeading: "\u0648\u06CC\u0631\u0627\u06CC\u0634 \u0628\u0627 Claude",
  sClaudeEnable: "\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC \u0648\u06CC\u0631\u0627\u06CC\u0634",
  sClaudeEnableDesc: "\u067E\u0633 \u0627\u0632 \u0631\u0648\u0646\u0648\u06CC\u0633\u06CC\u060C \u0645\u062A\u0646 \u0631\u0627 \u0628\u0631\u0627\u06CC \u062A\u0635\u062D\u06CC\u062D \u062F\u0633\u062A\u0648\u0631 \u0632\u0628\u0627\u0646 \u0648 \u0627\u0645\u0644\u0627 \u0628\u0647 Claude \u0627\u0631\u0633\u0627\u0644 \u06A9\u0646\u06CC\u062F",
  sClaudePath: "\u0645\u0633\u06CC\u0631 Claude",
  sClaudePathDesc: "\u0645\u0633\u06CC\u0631 \u0641\u0627\u06CC\u0644 \u0627\u062C\u0631\u0627\u06CC\u06CC Claude CLI",
  sClaudePrompt: "\u067E\u0631\u0627\u0645\u067E\u062A",
  sClaudePromptDesc: "\u062F\u0633\u062A\u0648\u0631\u0627\u0644\u0639\u0645\u0644\u200C\u0647\u0627\u06CC\u06CC \u06A9\u0647 \u0647\u0645\u0631\u0627\u0647 \u0628\u0627 \u0645\u062A\u0646 \u0631\u0648\u0646\u0648\u06CC\u0633\u06CC \u0634\u062F\u0647 \u0628\u0647 Claude \u0627\u0631\u0633\u0627\u0644 \u0645\u06CC\u200C\u0634\u0648\u062F",
  sClaudeReset: "\u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06CC",
  sDiagnosticsHeading: "\u062A\u0634\u062E\u06CC\u0635",
  sHealthCheck: "\u0628\u0631\u0631\u0633\u06CC \u0633\u06CC\u0633\u062A\u0645",
  sHealthCheckDesc: "\u062A\u0623\u06CC\u06CC\u062F \u0645\u06CC\u200C\u06A9\u0646\u062F \u06A9\u0647 \u062A\u0645\u0627\u0645 \u0627\u0628\u0632\u0627\u0631\u0647\u0627\u06CC \u0645\u0648\u0631\u062F \u0646\u06CC\u0627\u0632 \u0646\u0635\u0628 \u0648 \u0642\u0627\u0628\u0644 \u062F\u0633\u062A\u0631\u0633\u06CC \u0647\u0633\u062A\u0646\u062F",
  sVerify: "\u0628\u0631\u0631\u0633\u06CC",
  hModalTitle: "\u26A0\uFE0F Avatar Voice \u2014 \u062E\u0637\u0627\u06CC \u0631\u0627\u0647\u200C\u0627\u0646\u062F\u0627\u0632\u06CC",
  hModalBody: "\u0645\u0634\u06A9\u0644\u0627\u062A \u0628\u0627\u0644\u0627 \u0631\u0627 \u0628\u0631\u0637\u0631\u0641 \u06A9\u0646\u06CC\u062F\u060C \u0633\u067E\u0633 \u0627\u0641\u0632\u0648\u0646\u0647 \u0631\u0627 \u062F\u0631 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u2192 \u0627\u0641\u0632\u0648\u0646\u0647\u200C\u0647\u0627\u06CC \u062C\u0627\u0645\u0639\u0647 \u0645\u062C\u062F\u062F\u0627\u064B \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u06A9\u0646\u06CC\u062F.",
  hModalOk: "\u0628\u0627\u0634\u0647"
};
var TRANSLATIONS = { en, ru, de, zh, fr, es, it, pt, hi, fa };
function getObsidianLocale(app) {
  var _a, _b, _c, _d;
  const configLang = (_b = (_a = app.vault) == null ? void 0 : _a.config) == null ? void 0 : _b.lang;
  if (configLang && typeof configLang === "string")
    return configLang;
  try {
    const ml = (_d = (_c = window.moment) == null ? void 0 : _c.locale) == null ? void 0 : _d.call(_c);
    if (ml && typeof ml === "string" && ml.length >= 2)
      return ml;
  } catch (e) {
  }
  return "en";
}
function resolveLocale(locale) {
  const lower = locale.toLowerCase();
  if (TRANSLATIONS[lower])
    return lower;
  const base = lower.split("-")[0];
  if (TRANSLATIONS[base])
    return base;
  if (lower.startsWith("zh"))
    return "zh";
  if (lower.startsWith("pt"))
    return "pt";
  return "en";
}
function getStrings(app) {
  const locale = getObsidianLocale(app);
  return TRANSLATIONS[resolveLocale(locale)];
}

// src/SettingsTab.ts
var AvatarVoiceSettingsTab = class extends import_obsidian.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  display() {
    const { containerEl } = this;
    const s = getStrings(this.app);
    containerEl.empty();
    new import_obsidian.Setting(containerEl).setName(s.sWhisperHeading).setHeading();
    new import_obsidian.Setting(containerEl).setName(s.sWhisperPath).setDesc(s.sWhisperPathDesc).addText(
      (text) => text.setPlaceholder("whisper").setValue(this.plugin.settings.whisperPath).onChange(async (value) => {
        this.plugin.settings.whisperPath = value.trim() || "whisper";
        await this.plugin.saveSettings();
        this.plugin.resetWorker();
      })
    );
    new import_obsidian.Setting(containerEl).setName(s.sModel).setDesc(s.sModelDesc).addDropdown((drop) => {
      for (const m of WHISPER_MODELS)
        drop.addOption(m, m);
      drop.setValue(this.plugin.settings.whisperModel);
      drop.onChange(async (value) => {
        this.plugin.settings.whisperModel = value;
        await this.plugin.saveSettings();
        this.plugin.resetWorker();
      });
    });
    new import_obsidian.Setting(containerEl).setName(s.sRecordingHeading).setHeading();
    const langSetting = new import_obsidian.Setting(containerEl).setName(s.sLanguages).addText(
      (text) => text.setPlaceholder("en,ru").setValue(this.plugin.settings.languages).onChange(async (value) => {
        this.plugin.settings.languages = value;
        await this.plugin.saveSettings();
      })
    );
    langSetting.descEl.innerHTML = `${s.sLanguagesDesc} <a href="https://github.com/openai/whisper#available-models-and-languages" target="_blank">Whisper language codes</a>`;
    new import_obsidian.Setting(containerEl).setName(s.sClaudeHeading).setHeading();
    new import_obsidian.Setting(containerEl).setName(s.sClaudeEnable).setDesc(s.sClaudeEnableDesc).addToggle(
      (toggle) => toggle.setValue(this.plugin.settings.claudeEnabled).onChange(async (value) => {
        this.plugin.settings.claudeEnabled = value;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian.Setting(containerEl).setName(s.sClaudePath).setDesc(s.sClaudePathDesc).addText(
      (text) => text.setPlaceholder("claude").setValue(this.plugin.settings.claudePath).onChange(async (value) => {
        this.plugin.settings.claudePath = value.trim() || "claude";
        await this.plugin.saveSettings();
      })
    );
    const promptSetting = new import_obsidian.Setting(containerEl).setName(s.sClaudePrompt).setDesc(s.sClaudePromptDesc);
    promptSetting.settingEl.style.flexWrap = "wrap";
    promptSetting.controlEl.style.width = "100%";
    promptSetting.controlEl.style.flexDirection = "column";
    promptSetting.controlEl.style.alignItems = "stretch";
    const textarea = promptSetting.controlEl.createEl("textarea");
    textarea.value = this.plugin.settings.claudePrompt;
    textarea.rows = 4;
    textarea.style.width = "100%";
    textarea.style.resize = "vertical";
    textarea.style.fontFamily = "var(--font-monospace)";
    textarea.style.fontSize = "13px";
    textarea.style.marginBottom = "6px";
    textarea.addEventListener("input", async () => {
      this.plugin.settings.claudePrompt = textarea.value;
      await this.plugin.saveSettings();
    });
    const btnRow = promptSetting.controlEl.createDiv();
    btnRow.style.display = "flex";
    btnRow.style.justifyContent = "flex-end";
    const resetBtn = btnRow.createEl("button", { text: s.sClaudeReset });
    resetBtn.addEventListener("click", async () => {
      this.plugin.settings.claudePrompt = DEFAULT_CLAUDE_PROMPT;
      await this.plugin.saveSettings();
      textarea.value = DEFAULT_CLAUDE_PROMPT;
    });
    new import_obsidian.Setting(containerEl).setName(s.sDiagnosticsHeading).setHeading();
    const healthSetting = new import_obsidian.Setting(containerEl).setName(s.sHealthCheck).setDesc(s.sHealthCheckDesc);
    healthSetting.settingEl.style.flexWrap = "wrap";
    healthSetting.controlEl.style.width = "100%";
    healthSetting.controlEl.style.flexDirection = "column";
    healthSetting.controlEl.style.alignItems = "stretch";
    const healthTextarea = healthSetting.controlEl.createEl("textarea");
    healthTextarea.value = this.plugin.healthStatus;
    healthTextarea.rows = 4;
    healthTextarea.readOnly = true;
    healthTextarea.style.width = "100%";
    healthTextarea.style.resize = "vertical";
    healthTextarea.style.fontFamily = "var(--font-monospace)";
    healthTextarea.style.fontSize = "13px";
    healthTextarea.style.marginBottom = "6px";
    const healthBtnRow = healthSetting.controlEl.createDiv();
    healthBtnRow.style.display = "flex";
    healthBtnRow.style.justifyContent = "flex-end";
    const runBtn = healthBtnRow.createEl("button", { text: s.sVerify });
    runBtn.addEventListener("click", async () => {
      healthTextarea.value = "Running\u2026";
      await this.plugin.triggerHealthCheck();
      healthTextarea.value = this.plugin.healthStatus;
    });
  }
};

// src/HealthCheck.ts
var import_child_process = require("child_process");
var import_util = require("util");
var execAsync = (0, import_util.promisify)(import_child_process.exec);
async function isWhisperCallable(bin) {
  var _a, _b, _c, _d;
  try {
    await execAsync(`"${bin}" --help`);
    return true;
  } catch (err) {
    if ((err == null ? void 0 : err.code) === "ENOENT" || ((_a = err == null ? void 0 : err.message) == null ? void 0 : _a.includes("not found")) || ((_b = err == null ? void 0 : err.message) == null ? void 0 : _b.includes("No such file"))) {
      return false;
    }
    const combined = ((_c = err == null ? void 0 : err.stdout) != null ? _c : "") + ((_d = err == null ? void 0 : err.stderr) != null ? _d : "");
    return combined.includes("whisper") || combined.includes("usage") || combined.includes("model");
  }
}
async function getWhisperVersion() {
  for (const pip of ["pip3", "pip"]) {
    try {
      const { stdout } = await execAsync(`${pip} show openai-whisper`);
      const match = stdout.match(/Version:\s*(.+)/);
      if (match)
        return match[1].trim();
    } catch (e) {
    }
  }
  return null;
}
async function runHealthCheck(plugin) {
  const lines = [];
  const criticalErrors = [];
  const callable = await isWhisperCallable(plugin.settings.whisperPath);
  if (callable) {
    const version = await getWhisperVersion();
    const versionStr = version ? ` ${version}` : "";
    lines.push(`\u2713 whisper${versionStr}: OK`);
    console.log(`[avatar-voice] whisper ok, version: ${version != null ? version : "unknown"}`);
  } else {
    const msg = `whisper not found at: ${plugin.settings.whisperPath}`;
    lines.push(`\u2717 whisper: ${msg}`);
    criticalErrors.push(msg);
  }
  return { lines, criticalErrors };
}

// src/HealthCheckModal.ts
var import_obsidian2 = require("obsidian");
var HealthCheckModal = class extends import_obsidian2.Modal {
  constructor(app, message, onOk) {
    super(app);
    this.message = message;
    this.onOk = onOk;
  }
  onOpen() {
    const s = getStrings(this.app);
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h2", { text: s.hModalTitle });
    const pre = contentEl.createEl("pre");
    pre.style.whiteSpace = "pre-wrap";
    pre.style.background = "var(--background-secondary)";
    pre.style.padding = "12px";
    pre.style.borderRadius = "6px";
    pre.style.fontSize = "13px";
    pre.style.marginBottom = "16px";
    pre.setText(this.message);
    contentEl.createEl("p", {
      text: s.hModalBody,
      attr: { style: "color: var(--text-muted); font-size: 13px; margin-bottom: 16px;" }
    });
    const btn = contentEl.createEl("button", { text: s.hModalOk });
    btn.style.width = "100%";
    btn.addEventListener("click", () => {
      this.close();
      this.onOk();
    });
  }
  onClose() {
    this.contentEl.empty();
  }
};

// src/RecordingModal.ts
var import_obsidian3 = require("obsidian");
var os = __toESM(require("os"));
var path = __toESM(require("path"));
var fs = __toESM(require("fs"));

// src/ClaudeProofreader.ts
var import_child_process2 = require("child_process");
function proofread(claudePath, prompt, text) {
  return new Promise((resolve, reject) => {
    const input = `${prompt}

${text}`;
    let stdout = "";
    let stderr = "";
    let done = false;
    const child = (0, import_child_process2.spawn)(claudePath, ["--print"], {
      stdio: ["pipe", "pipe", "pipe"]
    });
    const timer = setTimeout(() => {
      if (done)
        return;
      done = true;
      child.kill("SIGTERM");
      reject(new Error("Claude timed out after 30s"));
    }, 3e4);
    child.stdin.write(input);
    child.stdin.end();
    child.stdout.on("data", (d) => {
      stdout += d.toString();
    });
    child.stderr.on("data", (d) => {
      stderr += d.toString();
    });
    child.on("close", (code) => {
      if (done)
        return;
      done = true;
      clearTimeout(timer);
      if (code === 0 && stdout.trim()) {
        resolve(stdout.trim());
      } else {
        reject(new Error(stderr.trim().split("\n")[0] || `claude exited with code ${code}`));
      }
    });
    child.on("error", (err) => {
      if (done)
        return;
      done = true;
      clearTimeout(timer);
      reject(err);
    });
  });
}

// src/RecordingModal.ts
var RecordingModal = class extends import_obsidian3.Modal {
  constructor(app, plugin, editor, worker) {
    super(app);
    this.plugin = plugin;
    this.editor = editor;
    this.worker = worker;
    this.mediaRecorder = null;
    this.chunks = [];
    this.selectedLanguage = plugin.settings.lastLanguage;
  }
  onOpen() {
    const s = getStrings(this.app);
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h2", { text: `${s.modalTitle} (${this.plugin.settings.whisperModel})` });
    const row = contentEl.createDiv();
    row.style.display = "flex";
    row.style.alignItems = "center";
    row.style.gap = "8px";
    row.style.marginBottom = "16px";
    row.createEl("label", { text: s.languageLabel });
    this.langSelect = row.createEl("select");
    const langs = this.plugin.settings.languages.split(",").map((l) => l.trim()).filter(Boolean);
    for (const lang of langs) {
      const opt = this.langSelect.createEl("option", { text: lang, value: lang });
      if (lang === this.selectedLanguage)
        opt.selected = true;
    }
    this.langSelect.addEventListener("change", () => {
      this.selectedLanguage = this.langSelect.value;
    });
    this.statusEl = contentEl.createEl("p", { text: s.statusRecording });
    this.statusEl.style.fontSize = "13px";
    this.statusEl.style.color = "var(--text-muted)";
    this.statusEl.style.margin = "0 0 12px 0";
    this.stopBtn = contentEl.createEl("button", { text: s.stopButton });
    this.stopBtn.style.width = "100%";
    this.stopBtn.addEventListener("click", () => this.stopRecording());
    this.startRecording().then(() => {
      this.stopBtn.focus();
    });
  }
  async startRecording() {
    const s = getStrings(this.app);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.chunks = [];
      this.mediaRecorder = new MediaRecorder(stream);
      this.mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0)
          this.chunks.push(e.data);
      };
      this.mediaRecorder.start();
    } catch (err) {
      new import_obsidian3.Notice(`${s.noticeMicError} ${err.message}`);
      this.close();
    }
  }
  async stopRecording() {
    const s = getStrings(this.app);
    if (!this.mediaRecorder || this.mediaRecorder.state === "inactive")
      return;
    this.stopBtn.disabled = true;
    this.langSelect.disabled = true;
    this.plugin.settings.lastLanguage = this.selectedLanguage;
    await this.plugin.saveSettings();
    await new Promise((resolve) => {
      this.mediaRecorder.onstop = () => resolve();
      this.mediaRecorder.stop();
      this.mediaRecorder.stream.getTracks().forEach((t) => t.stop());
    });
    const blob = new Blob(this.chunks, { type: "audio/webm" });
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
          text
        );
      }
      const cursor = this.editor.getCursor();
      const line = this.editor.getLine(cursor.line);
      const charBefore = cursor.ch > 0 ? line[cursor.ch - 1] : "";
      if (charBefore && charBefore !== " " && charBefore !== "\n") {
        text = " " + text;
      }
      this.editor.replaceSelection(text);
      try {
        fs.unlinkSync(audioPath);
      } catch (e) {
      }
      this.close();
    } catch (err) {
      this.statusEl.setText(`${s.statusError} ${err.message}`);
      this.stopBtn.disabled = false;
      this.langSelect.disabled = false;
      new import_obsidian3.Notice(`${s.noticeWhisperError} ${err.message}`, 1e4);
      try {
        fs.unlinkSync(audioPath);
      } catch (e) {
      }
    }
  }
  onClose() {
    if (this.mediaRecorder && this.mediaRecorder.state !== "inactive") {
      this.mediaRecorder.stop();
      this.mediaRecorder.stream.getTracks().forEach((t) => t.stop());
    }
    this.contentEl.empty();
  }
};

// src/WhisperWorker.ts
var import_child_process3 = require("child_process");
var import_child_process4 = require("child_process");
var import_util2 = require("util");
var fs2 = __toESM(require("fs"));
var os2 = __toESM(require("os"));
var path2 = __toESM(require("path"));
var execAsync2 = (0, import_util2.promisify)(import_child_process4.exec);
var WORKER_PY = `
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
var WhisperWorker = class {
  constructor(whisperBin, model) {
    this.whisperBin = whisperBin;
    this.model = model;
    this.state = "idle";
    this.process = null;
    this.loadPromise = null;
    this.loadResolve = null;
    this.loadReject = null;
    this.pending = null;
    this.stdoutBuf = "";
    this.scriptPath = path2.join(os2.tmpdir(), "avatar-voice-worker.py");
  }
  get isReady() {
    return this.state === "ready";
  }
  get isLoading() {
    return this.state === "loading";
  }
  /** Ensures the model is loaded. Returns a promise that resolves when ready. */
  async ensureLoaded() {
    var _a;
    if (this.state === "ready")
      return;
    if (this.state === "loading")
      return this.loadPromise;
    this.state = "loading";
    this.loadPromise = new Promise((resolve, reject) => {
      this.loadResolve = resolve;
      this.loadReject = reject;
    });
    try {
      await this.spawn();
    } catch (err) {
      this.state = "dead";
      (_a = this.loadReject) == null ? void 0 : _a.call(this, err instanceof Error ? err : new Error(String(err)));
      throw err;
    }
    return this.loadPromise;
  }
  async spawn() {
    fs2.writeFileSync(this.scriptPath, WORKER_PY, "utf8");
    const python = await this.findPython();
    this.process = (0, import_child_process3.spawn)(python, [this.scriptPath, this.model], {
      stdio: ["pipe", "pipe", "pipe"]
    });
    this.process.stderr.on("data", (data) => {
      var _a;
      const text = data.toString();
      if (text.includes("ready")) {
        this.state = "ready";
        (_a = this.loadResolve) == null ? void 0 : _a.call(this);
        this.loadResolve = null;
        this.loadReject = null;
      }
    });
    this.process.stdout.on("data", (data) => {
      var _a, _b;
      this.stdoutBuf += data.toString();
      const lines = this.stdoutBuf.split("\n");
      this.stdoutBuf = (_a = lines.pop()) != null ? _a : "";
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed)
          continue;
        try {
          const msg = JSON.parse(trimmed);
          if (this.pending) {
            if (msg.error) {
              this.pending.reject(new Error(msg.error));
            } else {
              this.pending.resolve((_b = msg.text) != null ? _b : "");
            }
            this.pending = null;
          }
        } catch (e) {
        }
      }
    });
    this.process.on("error", (err) => {
      var _a, _b;
      this.state = "dead";
      (_a = this.loadReject) == null ? void 0 : _a.call(this, err);
      this.loadResolve = null;
      this.loadReject = null;
      (_b = this.pending) == null ? void 0 : _b.reject(err);
      this.pending = null;
    });
    this.process.on("close", (code) => {
      var _a, _b;
      this.state = "dead";
      this.process = null;
      const err = new Error(`Whisper worker exited (code ${code})`);
      (_a = this.loadReject) == null ? void 0 : _a.call(this, err);
      this.loadResolve = null;
      this.loadReject = null;
      (_b = this.pending) == null ? void 0 : _b.reject(err);
      this.pending = null;
    });
  }
  async transcribe(audioPath, language) {
    if (this.state !== "ready" || !this.process) {
      throw new Error("Whisper worker not ready");
    }
    return new Promise((resolve, reject) => {
      this.pending = { resolve, reject };
      const msg = JSON.stringify({ audio: audioPath, language }) + "\n";
      this.process.stdin.write(msg);
    });
  }
  destroy() {
    if (this.process) {
      try {
        this.process.kill();
      } catch (e) {
      }
      this.process = null;
    }
    this.state = "idle";
    this.loadPromise = null;
    this.loadResolve = null;
    this.loadReject = null;
    this.pending = null;
    try {
      fs2.unlinkSync(this.scriptPath);
    } catch (e) {
    }
  }
  async findPython() {
    try {
      const { stdout } = await execAsync2(`which "${this.whisperBin}"`);
      const whisperFile = stdout.trim();
      const content = fs2.readFileSync(whisperFile, "utf8");
      const firstLine = content.split("\n")[0];
      if (firstLine.startsWith("#!")) {
        const shebang = firstLine.slice(2).trim();
        const envMatch = shebang.match(/env\s+(\S+)/);
        if (envMatch)
          return envMatch[1];
        return shebang;
      }
    } catch (e) {
    }
    for (const py of ["python3", "python"]) {
      try {
        await execAsync2(`${py} -c "import whisper"`);
        return py;
      } catch (e) {
      }
    }
    throw new Error("Cannot find Python with openai-whisper installed");
  }
};

// src/main.ts
var AvatarVoicePlugin = class extends import_obsidian4.Plugin {
  constructor() {
    super(...arguments);
    this.healthStatus = "Health check not run yet.";
    this.worker = null;
  }
  async onload() {
    if (this.app.isMobile) {
      console.log("[avatar-voice] skipping load on mobile");
      return;
    }
    await this.loadSettings();
    this.addSettingTab(new AvatarVoiceSettingsTab(this.app, this));
    this.runStartupHealthCheck();
    console.log("[avatar-voice] loaded");
  }
  async triggerHealthCheck() {
    this.healthStatus = "Running\u2026";
    try {
      const result = await runHealthCheck(this);
      this.healthStatus = result.lines.join("\n");
    } catch (err) {
      this.healthStatus = `Error: ${err.message}`;
    }
  }
  /** Call after whisperPath or whisperModel changes in settings */
  resetWorker() {
    var _a;
    (_a = this.worker) == null ? void 0 : _a.destroy();
    this.worker = null;
  }
  getWorker() {
    if (!this.worker) {
      this.worker = new WhisperWorker(this.settings.whisperPath, this.settings.whisperModel);
    }
    return this.worker;
  }
  async runStartupHealthCheck() {
    let healthResult;
    try {
      healthResult = await runHealthCheck(this);
      this.healthStatus = healthResult.lines.join("\n");
    } catch (err) {
      this.healthStatus = `Error: ${err.message}`;
      healthResult = { lines: [this.healthStatus], criticalErrors: [err.message] };
    }
    if (healthResult.criticalErrors.length > 0) {
      console.error("[avatar-voice] critical health check failures:", healthResult.criticalErrors);
      new HealthCheckModal(this.app, healthResult.lines.join("\n"), () => {
      }).open();
      return;
    }
    this.registerFunctionality();
  }
  openRecordingModal(editor) {
    new RecordingModal(this.app, this, editor, this.getWorker()).open();
  }
  registerFunctionality() {
    const s = getStrings(this.app);
    this.addRibbonIcon("microphone", s.ribbonTooltip, () => {
      const view = this.app.workspace.getActiveViewOfType(import_obsidian4.MarkdownView);
      if (!view) {
        new import_obsidian4.Notice(getStrings(this.app).noticeOpenNote);
        return;
      }
      this.openRecordingModal(view.editor);
    });
    this.addCommand({
      id: "start-recording",
      name: "Recording",
      editorCallback: (editor) => {
        this.openRecordingModal(editor);
      }
    });
    this.registerEvent(
      this.app.workspace.on("editor-menu", (menu, editor) => {
        menu.addItem((item) => {
          item.setTitle(getStrings(this.app).ribbonTooltip).setIcon("microphone").setSection("action").onClick(() => this.openRecordingModal(editor));
        });
      })
    );
  }
  onunload() {
    var _a;
    (_a = this.worker) == null ? void 0 : _a.destroy();
    this.worker = null;
    console.log("[avatar-voice] unloaded");
  }
  async loadSettings() {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
  }
  async saveSettings() {
    await this.saveData(this.settings);
  }
};
