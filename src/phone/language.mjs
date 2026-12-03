// SPDX-License-Identifier: MIT
import { readFileSync } from 'node:fs';
import english from './locales/en.json' with { type: 'json' };

const tags = ['ar','bn','de','en','es','fr','hi','id','it','ja','ko','nl','pl','pt-BR','ru','sv','th','tr','uk','vi','zh-Hans'];
const locales = new Map([['en', english]]);

function matchTag(tag) {
  if (tag === '*') return 'en';
  if (tag === 'zh' || /^zh-(?:hans|cn|sg)(?:-|$)/.test(tag)) return 'zh-Hans';
  if (tag === 'pt' || tag.startsWith('pt-')) return 'pt-BR';
  return tags.find(supported => supported.toLowerCase() === tag || supported === tag.split('-')[0]);
}

export function phoneLanguage(header = '') {
  const choices = String(header).slice(0, 2048).split(',').flatMap(part => {
    const match = /^\s*([\w*-]+)\s*(?:;\s*q\s*=\s*(0(?:\.\d{0,3})?|1(?:\.0{0,3})?))?\s*$/i.exec(part);
    if (!match) return [];
    const tag = matchTag(match[1].toLowerCase());
    const weight = Number(match[2] ?? 1);
    return tag && weight > 0 ? [{tag, weight}] : [];
  });
  const lang = choices.sort((a, b) => b.weight - a.weight)[0]?.tag ?? 'en';
  if (!locales.has(lang)) {
    const file = new URL(`./locales/${lang}.json`, import.meta.url);
    locales.set(lang, JSON.parse(readFileSync(file, 'utf8')));
  }
  return {lang, dir: lang === 'ar' ? 'rtl' : 'ltr', messages: locales.get(lang)};
}

export const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
})[char]);

// Encode only bundled messages when inserting string literals into a script.
export const scriptString = value => JSON.stringify(value).replaceAll('<', '\\u003c').replaceAll('\u2028', '\\u2028').replaceAll('\u2029', '\\u2029');
