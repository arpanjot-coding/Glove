// SPDX-License-Identifier: MIT
export const languageNames = {
  en: 'English', ar: 'العربية', bn: 'বাংলা', de: 'Deutsch', es: 'Español',
  fr: 'Français', hi: 'हिन्दी', id: 'Bahasa Indonesia', it: 'Italiano', ja: '日本語',
  ko: '한국어', nl: 'Nederlands', pl: 'Polski', 'pt-BR': 'Português (Brasil)',
  ru: 'Русский', sv: 'Svenska', th: 'ไทย', tr: 'Türkçe', uk: 'Українська',
  vi: 'Tiếng Việt', zh: '简体中文',
} as const;

type Language = keyof typeof languageNames;
export type LanguagePreference = Language | 'system';
type Messages = Record<string, string>;
const catalogues = import.meta.glob<Messages>('./locales/*.json', { import: 'default' });
const storageKey = 'glove.language';
let active: Language = 'en';
let messages: Messages = {};
let revision = 0;

function supported(value: string): value is Language {
  return Object.hasOwn(languageNames, value);
}

export function readLanguagePreference(): LanguagePreference {
  try {
    const saved = localStorage.getItem(storageKey);
    return saved && supported(saved) ? saved : 'system';
  } catch { return 'system'; }
}

function systemLanguage(): Language {
  for (const name of navigator.languages) {
    const language = name.split('-')[0].toLowerCase();
    if (language === 'pt') return 'pt-BR';
    if (supported(language)) return language;
  }
  return 'en';
}

export async function applyLanguage(preference: LanguagePreference, persist = true) {
  let language = preference === 'system' ? systemLanguage() : preference;
  const change = ++revision;
  let next: Messages = {};
  if (language !== 'en') {
    try { next = await catalogues[`./locales/${language}.json`](); }
    catch { language = 'en'; }
  }
  if (change !== revision) return false;
  active = language;
  messages = next;
  document.documentElement.lang = language === 'zh' ? 'zh-Hans' : language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  if (persist) {
    try { localStorage.setItem(storageKey, preference); } catch { /* Keep the choice for this window. */ }
  }
  return true;
}

export function uiLanguage() { return active; }

export function t(source: string, values?: Record<string, string | number>) {
  const message = Object.hasOwn(messages, source) ? messages[source] : source;
  if (!values) return message;
  return message.replace(/\{(\w+)\}/g, (token, key: string) =>
    Object.hasOwn(values, key) ? String(values[key]) : token);
}
