// SPDX-License-Identifier: MIT
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';

const localesDir = new URL('../src/ui/locales/', import.meta.url);
const expected = ['ar', 'bn', 'de', 'es', 'fr', 'hi', 'id', 'it', 'ja', 'ko', 'nl', 'pl', 'pt-BR', 'ru', 'sv', 'th', 'tr', 'uk', 'vi', 'zh'];
const localScript = {
  ar: /\p{Script=Arabic}/u, bn: /\p{Script=Bengali}/u, hi: /\p{Script=Devanagari}/u,
  ja: /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u, ko: /\p{Script=Hangul}/u,
  ru: /\p{Script=Cyrillic}/u, th: /\p{Script=Thai}/u, uk: /\p{Script=Cyrillic}/u, zh: /\p{Script=Han}/u,
};

test('all desktop languages cover the same messages and preserve interpolation fields', async () => {
  const files = (await readdir(localesDir)).filter(name => name.endsWith('.json')).sort();
  assert.deepEqual(files, expected.map(code => code + '.json'));
  let keys;
  for (const file of files) {
    const messages = JSON.parse(await readFile(new URL(file, localesDir), 'utf8'));
    const script = localScript[file.split('.')[0]];
    const present = Object.keys(messages).sort();
    if (!keys) keys = present;
    assert.deepEqual(present, keys, file);
    for (const [source, translation] of Object.entries(messages)) {
      const where = file + ': ' + source;
      assert.equal(typeof translation, 'string', where);
      assert.ok(translation.trim(), where);
      assert.deepEqual((translation.match(/\{\w+\}/g) || []).sort(),
        (source.match(/\{\w+\}/g) || []).sort(), where);
      if (script && source !== 'SAFARI · iOS 27+') assert.match(translation, script, where);
      for (const literal of source.match(/Glove|SHA-256|adb\.exe|scrcpy\.exe|com\.example\.app|192\.168\.1\.5:37123|43873|\bMCP\b|\bHTTP\b|\bAPK\b/g) || []) {
        assert.ok(translation.toLowerCase().includes(literal.toLowerCase()), where + ' lost ' + literal);
      }
    }
    for (const source of ['Display language', 'File sharing', 'Connect your phone', 'Copy MCP configuration']) {
      assert.ok(messages[source], file + ': ' + source);
      assert.notEqual(messages[source], source, file + ': ' + source);
    }
  }
});
