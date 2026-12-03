// SPDX-License-Identifier: MIT
import { createHash } from 'node:crypto';
import { createWriteStream } from 'node:fs';
import { mkdtemp, open, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { extname, isAbsolute, join } from 'node:path';
import { Transform, Writable } from 'node:stream';
import { pipeline } from 'node:stream/promises';

const MAX_APK_BYTES = 512 * 1024 * 1024;
export const validPackageName = name => typeof name === 'string' && name.length <= 255 &&
  /^[A-Za-z][A-Za-z0-9_]*(?:\.[A-Za-z][A-Za-z0-9_]*)+$/.test(name);
export const validApkPath = path => typeof path === 'string' && isAbsolute(path) &&
  !/^[\\/]{2}/.test(path) && !path.includes('\0') && extname(path).toLowerCase() === '.apk';
export const validDigest = digest => typeof digest === 'string' && /^[0-9a-f]{64}$/i.test(digest);

async function hashAndCopy(path, destination, signal) {
  if (!validApkPath(path)) throw new Error('Choose one .apk file by its absolute local path.');
  const source = await open(path, 'r').catch(() => { throw new Error('The selected APK could not be opened.'); });
  try {
    const info = await source.stat();
    if (!info.isFile() || info.size < 1 || info.size > MAX_APK_BYTES) {
      throw new Error('Choose a regular APK file between 1 byte and 512 MiB.');
    }
    const hash = createHash('sha256');
    let size = 0;
    const digest = new Transform({ transform(chunk, _encoding, callback) {
      size += chunk.length;
      if (size > info.size) return callback(new Error('The APK changed while it was being read.'));
      hash.update(chunk);
      callback(null, chunk);
    } });
    const sink = destination ? createWriteStream(destination, { flags: 'wx', mode: 0o600 }) :
      new Writable({ write(_chunk, _encoding, callback) { callback(); } });
    await pipeline(source.createReadStream({ autoClose: false }), digest, sink, { signal });
    if (size !== info.size) throw new Error('The APK changed while it was being read.');
    return hash.digest('hex');
  } finally { await source.close(); }
}

export function hashApk(path) { return hashAndCopy(path); }

export async function withVerifiedApk(path, expected, signal, install) {
  if (!validDigest(expected)) throw new Error('The owner must configure an APK SHA-256 digest.');
  const directory = await mkdtemp(join(tmpdir(), 'glove-install-'));
  const copy = join(directory, 'selected.apk');
  try {
    const actual = await hashAndCopy(path, copy, signal);
    if (actual !== expected.toLowerCase()) throw new Error('The APK differs from the approved build. Select the intended APK again in Glove.');
    signal?.throwIfAborted();
    return await install(copy);
  } finally { await rm(directory, { recursive: true, force: true }); }
}
