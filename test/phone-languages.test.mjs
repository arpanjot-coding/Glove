// SPDX-License-Identifier: MIT
import test from 'node:test';
import assert from 'node:assert/strict';
import { Script } from 'node:vm';
import { escapeHtml, phoneLanguage } from '../src/phone/language.mjs';
import { phonePage } from '../src/sharing/phone-page.mjs';
import { setupPage, screenPage, screenScriptFor } from '../src/viewing/pages.mjs';

test('phone pages negotiate the first supported language in order of preference', () => {
  const choices = [
    ['', 'en'], ['xx, nl-NL', 'nl'], ['ru;q=0, ar-EG;q=0.6, de;q=0.8', 'de'],
    ['sv;q=0.5, uk;q=0.5', 'sv'], ['zh-CN', 'zh-Hans'], ['zh-Hans-SG', 'zh-Hans'],
    ['zh-Hant, ja;q=0.9', 'ja'], ['pt-br', 'pt-BR'], ['en-GB', 'en'],
    ['../../it, fr-CA', 'fr'], ['xx, *', 'en'],
  ];
  for (const [header, expected] of choices) assert.equal(phoneLanguage(header).lang, expected, header);
});

test('all 21 languages render the file and screen workflows with working scripts and trust instructions', () => {
  const tags = ['ar', 'bn', 'de', 'en', 'es', 'fr', 'hi', 'id', 'it', 'ja', 'ko', 'nl', 'pl', 'pt-BR', 'ru', 'sv', 'th', 'tr', 'uk', 'vi', 'zh-Hans'];
  const english = phoneLanguage().messages;
  const keys = Object.keys(english).sort();
  for (const tag of tags) {
    const locale = phoneLanguage(tag);
    assert.equal(locale.lang, tag);
    assert.deepEqual(Object.keys(locale.messages).sort(), keys, tag);
    for (const value of Object.values(locale.messages)) assert.ok(value.trim(), tag);
    const marker = `lang="${tag}" dir="${tag === 'ar' ? 'rtl' : 'ltr'}"`;
    const handoff = phonePage('test', true, locale);
    const downloadOnly = phonePage('test', false, locale);
    const setup = setupPage({secureUrl:'https://localhost/s/test', profilePath:'profile', fingerprint:'AB:01', rootName:'<local CA>'}, locale);
    const screen = screenPage({scriptPath:'screen.js'}, locale);
    for (const html of [handoff, downloadOnly, setup, screen]) assert.ok(html.includes(marker), tag);
    assert.ok(handoff.includes(escapeHtml(locale.messages.privacy)), tag);
    assert.ok(downloadOnly.includes(escapeHtml(locale.messages.installIntro)), tag);
    for (const key of ['httpWarning', 'desktopReference', 'doNotInstall', 'compare', 'stopWarning', 'verified']) {
      assert.ok(setup.includes(escapeHtml(locale.messages[key])), tag + ' ' + key);
    }
    assert.ok(setup.includes('&lt;local CA&gt;'), tag);
    assert.ok(screen.includes(escapeHtml(locale.messages.startScreen)), tag);
    assert.doesNotThrow(() => new Script(handoff.match(/<script nonce="test">([\s\S]+?)<\/script>/)[1]), tag);
    assert.doesNotThrow(() => new Script(screenScriptFor(locale)), tag);
    if (tag !== 'en') {
      assert.notEqual(locale.messages.compare, english.compare, tag);
      assert.notEqual(locale.messages.privacy, english.privacy, tag);
    }
  }
});
