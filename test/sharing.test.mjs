// SPDX-License-Identifier: MIT
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { mkdtemp, mkdir, writeFile, readFile, readdir, rm, stat, utimes } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import vm from 'node:vm';
import { ShareService, MAX_UPLOAD_BYTES, DISK_RESERVE_BYTES } from '../src/sharing/service.mjs';
import { phonePage } from '../src/sharing/phone-page.mjs';

async function fixture(t, options = {}) {
  const root = await mkdtemp(path.join(os.tmpdir(), 'glove-sharing-test-'));
  const receiveDir = path.join(root, 'received');
  const changes = [];
  const service = new ShareService({ receiveDir, onChange: snapshot => changes.push(snapshot), ...options });
  t.after(async () => { await service.stop(); await rm(root, { recursive: true, force: true }); });
  const session = await service.start({ host: '127.0.0.1' });
  const base = `http://127.0.0.1:${session.port}/s/${session.token}/`;
  return { root, receiveDir, service, session, base, changes };
}

function request(url, { method = 'GET', headers = {}, body } = {}) {
  return new Promise((resolve, reject) => {
    const req = http.request(url, { method, headers, agent: false }, res => {
      const chunks = [];
      res.on('data', chunk => chunks.push(chunk));
      res.on('error', reject);
      res.on('end', () => {
        const bytes = Buffer.concat(chunks);
        resolve({ status: res.statusCode, headers: res.headers, bytes, json: () => JSON.parse(bytes.toString()) });
      });
    });
    req.on('error', reject);
    req.end(body);
  });
}

function upload(base, name, bytes) {
  return request(`${base}api/upload?name=${encodeURIComponent(name)}`, { method: 'POST',
    headers: { 'Content-Type': 'application/octet-stream', 'Content-Length': String(bytes.length) }, body: bytes });
}

async function eventually(predicate, message) {
  for (let attempt = 0; attempt < 100; attempt++) {
    if (await predicate()) return;
    await delay(20);
  }
  assert.fail(message);
}

test('real loopback handoff lists and downloads exactly the explicitly added bytes', async t => {
  const { root, service, base, changes } = await fixture(t);
  const bytes = Buffer.from(Array.from({ length: 131_113 }, (_, i) => (i * 71) % 256));
  const selected = path.join(root, 'selected ü.bin');
  await writeFile(selected, bytes);
  const snapshot = await service.addFiles([selected, selected]);
  assert.equal(snapshot.items.length, 1, 'duplicate selections do not consume list entries');
  assert.equal(snapshot.items[0].direction, 'to-phone');
  assert.equal(snapshot.items[0].size, bytes.length);
  assert.ok(!JSON.stringify(snapshot).includes(root), 'desktop paths are not exposed over HTTP');
  const listing = await request(`${base}api/items`);
  assert.equal(listing.status, 200);
  assert.deepEqual(listing.json(), { items: snapshot.items });
  const file = await request(`${base}files/${snapshot.items[0].id}`);
  assert.equal(file.status, 200);
  assert.deepEqual(file.bytes, bytes);
  assert.match(file.headers['content-disposition'], /^attachment;/);
  assert.match(file.headers['content-disposition'], /filename\*=UTF-8''/);
  assert.equal(file.headers['access-control-allow-origin'], undefined);
  const head = await request(`${base}files/${snapshot.items[0].id}`, { method: 'HEAD' });
  assert.equal(head.status, 200);
  assert.equal(Number(head.headers['content-length']), bytes.length);
  assert.equal(head.bytes.length, 0);
  assert.equal(changes.at(-1).items[0].id, snapshot.items[0].id);
  assert.equal(service.remove(snapshot.items[0].id).items.length, 0);
  assert.deepEqual(await readFile(selected), bytes, 'removing a share does not delete a file');
  assert.equal((await request(`${base}files/${snapshot.items[0].id}`)).status, 404);
});

test('an Android installer session exposes only its APK and accepts no phone uploads', async t => {
  const { root, receiveDir, service } = await fixture(t);
  const selected = path.join(root, 'personal.txt');
  const apk = path.join(root, 'Glove-Companion.apk');
  await writeFile(selected, 'Unrelated test file');
  await writeFile(apk, 'Test APK bytes');
  await service.addFiles([selected]);
  await service.stop();

  const installer = new ShareService({ receiveDir, allowUploads: false });
  t.after(() => installer.stop());
  const { urls: [base] } = await installer.start({ host: '127.0.0.1' });
  await installer.addFiles([apk]);
  assert.deepEqual((await request(base + 'api/items')).json().items.map(item => item.name), ['Glove-Companion.apk']);
  assert.match((await request(base)).bytes.toString(), /aria-labelledby="send-heading" hidden/);
  assert.equal((await upload(base, 'unexpected.txt', Buffer.from('test'))).status, 405);
  assert.deepEqual(await readdir(receiveDir), []);
  assert.deepEqual(service.snapshot().items.map(item => item.name), ['personal.txt']);
});

test('same-size edits require a fresh desktop selection and invalidate the old file link', async t => {
  const { root, service, base } = await fixture(t);
  const selected = path.join(root, 'same-size.txt');
  await writeFile(selected, 'first');
  const { items: [original] } = await service.addFiles([selected]);
  await writeFile(selected, 'later');
  await utimes(selected, new Date('2023-01-01'), new Date('2023-01-01'));
  assert.equal((await request(`${base}files/${original.id}`)).status, 409);
  const { items } = await service.addFiles([selected]);
  assert.equal(items.length, 1);
  assert.notEqual(items[0].id, original.id);
  assert.equal((await request(`${base}files/${original.id}`)).status, 404);
  assert.equal((await request(`${base}files/${items[0].id}`)).bytes.toString(), 'later');
});

test('phone batch retry skips completed uploads and ignores a stale file-list refresh', async () => {
  function element() {
    return {
      children: [],
      disabled: true,
      events: {},
      classList: { toggle() {} },
      addEventListener(event, handler) { this.events[event] = handler; },
      setAttribute() {},
      replaceChildren() { this.children = []; },
      append(...children) { this.children.push(...children); },
    };
  }
  const elements = Object.fromEntries(['picker', 'send', 'status', 'selection', 'files', 'empty', 'count'].map(id => [id, element()]));
  const { picker, send, status, selection, count } = elements;
  const uploads = [];
  let resolveRefresh;
  const script = phonePage('test-nonce').split('<script nonce="test-nonce">')[1].split('</script>')[0];
  vm.runInNewContext(script, {
    document: { getElementById: id => elements[id], createElement: element, addEventListener() {} },
    location: { href: 'http://localhost/s/test/' },
    AbortSignal, URL,
    setInterval() {},
    fetch: async (url, options) => {
      if (url.pathname.endsWith('/api/items')) return new Promise(resolve => { resolveRefresh = resolve; });
      uploads.push(options.body.name);
      if (uploads.length === 2) return { status: 500, ok: false, json: async () => ({ error: 'Test interrupted upload' }) };
      const names = [...new Set(uploads)];
      return { status: 201, ok: true, json: async () => ({
        snapshot: { items: names.map(name => ({ id: name, name, size: 1, direction: 'from-phone' })) },
      }) };
    },
  });
  picker.files = [{ name: 'first', size: 1 }, { name: 'second', size: 1 }];
  picker.events.change();
  await send.events.click();
  assert.match(status.textContent, /Files received: 1/);
  assert.match(selection.textContent, /^Files selected: 1 .*second/);
  assert.equal(send.disabled, false);
  resolveRefresh({ status: 200, ok: true, json: async () => ({ items: [] }) });
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(count.textContent, '1');
  await send.events.click();
  assert.deepEqual(uploads, ['first', 'second', 'second']);
  assert.equal(count.textContent, '2');
  assert.equal(send.disabled, true);
});

test('raw uploads preserve bytes, sanitize traversal, avoid collisions, and notify desktop', async t => {
  const { root, receiveDir, service, base, changes } = await fixture(t);
  const bytes = Buffer.from(Array.from({ length: 67_001 }, (_, i) => i % 256));
  await writeFile(path.join(receiveDir, 'photo.bin'), 'existing');
  const incoming = await upload(base, '../../outside\\photo.bin', bytes);
  assert.equal(incoming.status, 201);
  const item = incoming.json().item;
  assert.deepEqual(incoming.json().snapshot, { items: [item] });
  assert.equal(item.name, 'photo (1).bin');
  assert.equal(item.direction, 'from-phone');
  assert.equal(item.size, bytes.length);
  assert.deepEqual(await readFile(path.join(receiveDir, item.name)), bytes);
  assert.equal(await readFile(path.join(receiveDir, 'photo.bin'), 'utf8'), 'existing');
  assert.deepEqual(await readdir(root), ['received']);
  assert.deepEqual((await request(`${base}files/${item.id}`)).bytes, bytes);
  assert.equal(changes.at(-1).items.at(-1).id, item.id);
  const reserved = await upload(base, 'CON.txt', Buffer.from('device-name'));
  assert.equal(reserved.status, 201);
  assert.equal(reserved.json().item.name, '_CON.txt');
  const empty = await upload(base, 'empty.txt', Buffer.alloc(0));
  assert.equal(empty.status, 201);
  assert.equal((await readFile(path.join(receiveDir, 'empty.txt'))).length, 0);
  const emoji = await upload(base, '😀'.repeat(120) + '.txt', Buffer.from('unicode'));
  assert.equal(emoji.status, 201);
  assert.ok(emoji.json().item.name.length <= 160);
  assert.ok((await readdir(receiveDir)).every(name => !name.endsWith('.part')));
  assert.equal(service.snapshot().items.length, 4);
});

test('incoming display names keep ordinary RTL text and save consistently on Windows', async t => {
  const { base, receiveDir } = await fixture(t);
  const names = [
    ['تقرير\u200f.txt', 'تقرير-.txt'],
    ['CONOUT$.txt', '_CONOUT$.txt'],
    ['a'.repeat(159) + '.end', 'a'.repeat(159)],
  ];
  for (const [original, expected] of names) {
    const result = await upload(base, original, Buffer.from('test'));
    assert.equal(result.status, 201);
    assert.equal(result.json().item.name, expected);
    assert.ok((await readdir(receiveDir)).includes(expected));
  }
});

test('wrong or expired tokens, arbitrary paths and cross-origin uploads are refused', async t => {
  const { base, session, service, receiveDir } = await fixture(t);
  const wrong = base.replace(session.token, 'a'.repeat(43));
  assert.equal((await request(wrong)).status, 404);
  assert.equal((await request(`${wrong}api/items`)).status, 404);
  assert.equal((await upload(wrong, 'denied.txt', Buffer.from('no'))).status, 404);
  assert.equal((await request(`${base}files/not-a-file-id?path=C:/Windows/win.ini`)).status, 404);
  assert.equal((await request(`${base}files/${'a'.repeat(32)}`)).status, 404);
  const crossOrigin = await request(`${base}api/upload?name=denied.txt`, { method: 'POST', body: 'no',
    headers: { Origin: 'https://example.invalid', 'Content-Type': 'application/octet-stream' } });
  assert.equal(crossOrigin.status, 403);
  assert.equal(crossOrigin.headers['access-control-allow-origin'], undefined);
  assert.deepEqual(await readdir(receiveDir), []);
  await service.stop();
  assert.deepEqual(service.snapshot(), { running: false, port: null, urls: [], items: [] });
  const restarted = await service.start({ host: '127.0.0.1', port: session.port });
  assert.notEqual(restarted.token, session.token);
  assert.equal((await request(base)).status, 404, 'old tokens stay invalid after a restart on the same port');
  assert.equal((await request(restarted.urls[0])).status, 200);
});

test('a phone link opens as a top-level document from an external scanner', async t => {
  const { base } = await fixture(t);
  const headers = { 'Sec-Fetch-Site': 'cross-site', 'Sec-Fetch-Mode': 'navigate', 'Sec-Fetch-Dest': 'document' };
  assert.equal((await request(base, { headers })).status, 200);
  assert.equal((await request(base, { method: 'HEAD', headers })).status, 200);
  assert.equal((await request(base.slice(0, -1), { headers })).status, 308);
  assert.equal((await request(base, { headers: { ...headers, 'Sec-Fetch-Dest': 'iframe' } })).status, 403);
  assert.equal((await request(base + 'api/items', { headers })).status, 403);
  assert.equal((await request(base + 'api/upload', { headers, method: 'POST' })).status, 403);
});

test('oversized declarations and unsupported encodings fail before creating any files', async t => {
  const { base, receiveDir, service } = await fixture(t);
  // Deliberately send only headers: a server must reject without buffering a huge body.
  const oversized = await request(`${base}api/upload?name=too-big.bin`, { method: 'POST',
    headers: { 'Content-Length': String(MAX_UPLOAD_BYTES + 1), 'Content-Type': 'application/octet-stream' } });
  assert.equal(oversized.status, 413);
  const encoded = await request(`${base}api/upload?name=compressed.bin`, { method: 'POST', body: 'abc',
    headers: { 'Content-Encoding': 'gzip', 'Content-Type': 'application/octet-stream' } });
  assert.equal(encoded.status, 415);
  assert.equal(service.snapshot().items.length, 0);
  assert.deepEqual(await readdir(receiveDir), []);
});

test('declared uploads reserve remaining disk space across concurrent requests', async t => {
  let available = DISK_RESERVE_BYTES + 12;
  const { base, receiveDir } = await fixture(t, { freeBytes: async () => available });
  assert.equal((await upload(base, 'too-large.txt', Buffer.alloc(13))).status, 507);
  assert.deepEqual(await readdir(receiveDir), []);
  const pending = http.request(base + 'api/upload?name=pending', { method: 'POST',
    headers: { 'Content-Length': '12' } });
  pending.on('error', () => {});
  t.after(() => pending.destroy());
  pending.write('a');
  await eventually(async () => {
    const [part] = await readdir(receiveDir);
    return part && (await stat(path.join(receiveDir, part))).size === 1;
  }, 'first upload did not write its first byte');
  available--;  // The other eleven available bytes are committed to the first upload.
  assert.equal((await upload(base, 'second.txt', Buffer.from('b'))).status, 507);
  pending.destroy();
  await eventually(async () => (await readdir(receiveDir)).length === 0, 'cancelled upload did not clean up');
  available = DISK_RESERVE_BYTES + 12;
  assert.equal((await upload(base, 'retry.txt', Buffer.alloc(12))).status, 201);
});

test('a chunked upload returns a storage error and cleans only its own partial file', async t => {
  let available = DISK_RESERVE_BYTES + 4;
  const { base, receiveDir, service } = await fixture(t, { freeBytes: async () => available });
  const existing = '.glove-existing.part';
  await writeFile(path.join(receiveDir, existing), 'keep');
  let pending;
  const status = new Promise((resolve, reject) => {
    pending = http.request(base + 'api/upload?name=stream.bin', { method: 'POST' }, res => {
      res.resume();
      res.on('end', () => resolve(res.statusCode));
    });
    pending.on('error', reject);
  });
  pending.write('1234');
  await eventually(async () => {
    const partial = (await readdir(receiveDir)).find(name => name !== existing);
    return partial && (await stat(path.join(receiveDir, partial))).size === 4;
  }, 'chunked upload did not write first four bytes');
  available = DISK_RESERVE_BYTES;
  pending.end('5');
  assert.equal(await status, 507);
  assert.deepEqual(service.snapshot().items, []);
  assert.deepEqual(await readdir(receiveDir), [existing]);
  assert.equal(await readFile(path.join(receiveDir, existing), 'utf8'), 'keep');
});

test('a disconnected upload is cleaned up without publishing a partial item', async t => {
  const { base, receiveDir, service } = await fixture(t);
  const req = http.request(`${base}api/upload?name=partial.bin`, { method: 'POST', agent: false,
    headers: { 'Content-Length': '1000000', 'Content-Type': 'application/octet-stream' } });
  req.on('error', () => {});
  req.write(Buffer.alloc(16_384, 7));
  await eventually(async () => (await readdir(receiveDir)).some(name => name.endsWith('.part')), 'temporary file was never created');
  req.destroy();
  await eventually(async () => (await readdir(receiveDir)).length === 0, 'partial upload was not removed');
  assert.equal(service.snapshot().items.length, 0);
  assert.equal((await upload(base, 'after-cancel.bin', Buffer.from('works'))).status, 201);
});

test('chunked raw-byte uploads work without a Content-Length header', async t => {
  const { base, receiveDir } = await fixture(t);
  const chunks = [Buffer.from([0, 255, 128, 1]), Buffer.alloc(77_777, 91), Buffer.from('end')];
  const response = await new Promise((resolve, reject) => {
    const req = http.request(`${base}api/upload?name=chunked.bin`, { method: 'POST', agent: false,
      headers: { 'Content-Type': 'application/octet-stream' } }, res => {
      const result = [];
      res.on('data', chunk => result.push(chunk));
      res.on('end', () => resolve({ status: res.statusCode, result: JSON.parse(Buffer.concat(result)) }));
      res.on('error', reject);
    });
    req.on('error', reject);
    for (const chunk of chunks) req.write(chunk);
    req.end();
  });
  assert.equal(response.status, 201);
  assert.deepEqual(await readFile(path.join(receiveDir, response.result.item.name)), Buffer.concat(chunks));
});

test('concurrent upload slots and request rates are bounded', async t => {
  const { base, receiveDir, service } = await fixture(t);
  const pending = [];
  for (let i = 0; i < 3; i++) {
    const req = http.request(`${base}api/upload?name=pending-${i}.bin`, { method: 'POST', agent: false,
      headers: { 'Content-Length': '1000000', 'Content-Type': 'application/octet-stream' } });
    req.on('error', () => {});
    req.write('not-finished');
    pending.push(req);
  }
  await eventually(async () => (await readdir(receiveDir)).length === 3, 'concurrent uploads did not start');
  assert.equal((await upload(base, 'fourth.bin', Buffer.from('no'))).status, 429);
  pending.forEach(req => req.destroy());
  await eventually(async () => (await readdir(receiveDir)).length === 0, 'concurrent temporary files were not removed');
  let limited = false;
  for (let i = 0; i < 85; i++) {
    const response = await request(`${base}api/items`);
    if (response.status === 429) { limited = true; assert.equal(response.headers['retry-after'], '3'); break; }
    assert.equal(response.status, 200);
  }
  assert.equal(limited, true, 'requests must be rate-limited');
  assert.equal(service.snapshot().items.length, 0);
});

test('stopping during an upload closes the connection and waits for partial-file cleanup', async t => {
  const { base, receiveDir, service } = await fixture(t);
  const req = http.request(`${base}api/upload?name=stopped.bin`, { method: 'POST', agent: false,
    headers: { 'Content-Length': '1000000', 'Content-Type': 'application/octet-stream' } });
  req.on('error', () => {});
  req.write(Buffer.alloc(16_384));
  await eventually(async () => (await readdir(receiveDir)).length > 0, 'upload did not start');
  await service.stop();
  assert.deepEqual(await readdir(receiveDir), []);
  assert.equal(service.snapshot().running, false);
  assert.equal(service.snapshot().items.length, 0);
  req.destroy();
});

test('phone document is self-contained, responsive, and protected by a nonce policy', async t => {
  const { base } = await fixture(t);
  const page = await request(base);
  assert.equal(page.status, 200);
  assert.match(page.headers['content-security-policy'], /script-src 'nonce-/);
  assert.equal(page.headers['referrer-policy'], 'no-referrer');
  assert.equal(page.headers['x-frame-options'], 'DENY');
  const html = page.bytes.toString();
  assert.match(html, /name="viewport"/);
  assert.match(html, /type="file" multiple/);
  assert.match(html, /fetch\(endpoint/);
  assert.match(html, /HTTP connection is not encrypted/);
  assert.doesNotMatch(html, /<script[^>]+src=/i);
  const arabic = await request(base, { headers: { 'Accept-Language': 'ar-EG, en;q=0.5' } });
  assert.equal(arabic.headers['content-language'], 'ar');
  assert.equal(arabic.headers.vary, 'Accept-Language');
  assert.match(arabic.bytes.toString(), /<html lang="ar" dir="rtl">/);
  const short = await request(base.slice(0, -1));
  assert.equal(short.status, 308);
  assert.equal(short.headers.location, new URL(base).pathname);
});

test('selections are validated as a batch and file-count limits reject before filesystem work', async t => {
  const { root, service } = await fixture(t);
  await writeFile(path.join(root, 'ok.txt'), 'ok');
  await mkdir(path.join(root, 'directory'));
  await assert.rejects(service.addFiles([path.join(root, 'ok.txt'), path.join(root, 'directory')]), /regular files/);
  assert.equal(service.snapshot().items.length, 0);
  await assert.rejects(service.addFiles(Array(501).fill(path.join(root, 'missing'))), /500 files/);
  assert.equal(service.snapshot().items.length, 0);
});

test('receive folder changes are validated between sessions and new uploads use only the new folder', async t => {
  const { root, receiveDir, service, base } = await fixture(t);
  const newDirectory = path.join(root, 'new-destination');
  await mkdir(newDirectory);
  await assert.rejects(service.setReceiveDir(newDirectory), /Stop file sharing/);
  assert.equal((await upload(base, 'before.txt', Buffer.from('original destination'))).status, 201);
  await service.stop();
  await assert.rejects(service.setReceiveDir(''), /receive folder is required/);
  await assert.rejects(service.setReceiveDir(path.join(receiveDir, 'before.txt')), /must be a directory/);
  await assert.rejects(service.setReceiveDir(path.join(root, 'missing')), { code: 'ENOENT' });

  const starting = service.start({ host: '127.0.0.1' });
  await assert.rejects(service.setReceiveDir(newDirectory), /Stop file sharing/);
  await starting;
  const stopping = service.stop();
  await assert.rejects(service.setReceiveDir(newDirectory), /Stop file sharing/);
  await stopping;

  await service.setReceiveDir(newDirectory);
  const restarted = await service.start({ host: '127.0.0.1' });
  const incoming = await upload(restarted.urls[0], 'after.txt', Buffer.from('new destination'));
  assert.equal(incoming.status, 201);
  assert.deepEqual(await readdir(receiveDir), ['before.txt']);
  assert.deepEqual(await readdir(newDirectory), ['after.txt']);
  assert.equal(await readFile(path.join(newDirectory, 'after.txt'), 'utf8'), 'new destination');
  assert.equal(await readFile(path.join(receiveDir, 'before.txt'), 'utf8'), 'original destination');
});
