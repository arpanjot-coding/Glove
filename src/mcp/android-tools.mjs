// SPDX-License-Identifier: MIT
import { execFile } from 'node:child_process';
import { dirname } from 'node:path';
import { promisify } from 'node:util';
import { validApkPath, validDigest, validPackageName, withVerifiedApk } from './apk.mjs';

const exec = promisify(execFile);
const PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const MAX_SCREEN_BYTES = 16 * 1024 * 1024;
const MAX_SCREEN_PIXELS = 20_000_000;
const MAX_COORDINATE = 16383;

export function validSerial(serial) {
  return typeof serial === 'string' && /^[A-Za-z0-9\[][A-Za-z0-9._:%\[\]-]{0,199}$/.test(serial);
}

export function createAdbRunner(adb, port = 5037) {
  return async (args, { signal, maxBuffer = 1024 * 1024, timeout = 10_000 } = {}) => {
    try {
      const { stdout } = await exec(adb, ['-H', '127.0.0.1', '-P', String(port), ...args], {
        cwd: dirname(adb),
        encoding: 'buffer',
        maxBuffer,
        shell: false,
        signal,
        timeout,
        windowsHide: true
      });
      return stdout;
    } catch (error) {
      if (error.code === 'ERR_CHILD_PROCESS_STDIO_MAXBUFFER') throw new Error('Android output exceeded the size limit.');
      if (error.killed && !signal?.aborted) throw new Error(`Android did not respond within ${timeout / 1000} seconds. Check the device before retrying.`);
      const installFailure = args[2] === 'install' && String(error.stderr || error.stdout || '').match(/\bINSTALL_(?:FAILED|PARSE_FAILED)_[A-Z0-9_]+\b/);
      if (installFailure) throw new Error(`Android declined the APK (${installFailure[0]}). Check its signature, version and device policy.`);
      if (error.code === 'ENOENT') throw new Error('ADB could not start. Check the configured tools path.');
      throw new Error('ADB could not complete the request. Check that the selected device is connected and authorized.');
    }
  };
}

function connectionType(serial) {
  if (serial.startsWith('emulator-')) return 'emulator';
  if (serial.includes(':') || /\._adb-tls-connect\._tcp(?:\.local)?\.?$/.test(serial)) return 'wireless';
  return 'usb';
}

function authorizedDevices(output, selected) {
  return output.toString('utf8').split(/\r?\n/).flatMap(line => {
    const [serial, status, ...details] = line.trim().split(/\s+/);
    if (status !== 'device' || !validSerial(serial) || (selected && serial !== selected)) return [];
    const model = details.find(detail => detail.startsWith('model:'))?.slice(6).replaceAll('_', ' ') ?? '';
    const id = details.find(detail => /^transport_id:[1-9][0-9]{0,19}$/.test(detail))?.slice(13);
    return [{
      serial, id,
      model: model.replace(/[^\p{L}\p{N} ._-]/gu, '').slice(0, 100) || 'Android',
      connection: connectionType(serial)
    }];
  });
}

function dimensions(png) {
  if (!Buffer.isBuffer(png) || png.length < 33 || png.length > MAX_SCREEN_BYTES ||
      !png.subarray(0, 8).equals(PNG_SIGNATURE) || png.readUInt32BE(8) !== 13 ||
      png.toString('ascii', 12, 16) !== 'IHDR' || png.toString('ascii', png.length - 8, png.length - 4) !== 'IEND') {
    throw new Error('Android did not return a PNG screenshot.');
  }
  const width = png.readUInt32BE(16);
  const height = png.readUInt32BE(20);
  if (width < 1 || height < 1 || width > MAX_COORDINATE + 1 || height > MAX_COORDINATE + 1 ||
      width * height > MAX_SCREEN_PIXELS) {
    throw new Error('Android returned unsupported screenshot dimensions.');
  }
  return { width, height };
}

const emptySchema = { type: 'object', properties: {}, additionalProperties: false };
const coordinates = { type: 'integer', minimum: 0, maximum: MAX_COORDINATE };
const tapSchema = {
  type: 'object',
  properties: { x: coordinates, y: coordinates },
  required: ['x', 'y'],
  additionalProperties: false
};
const swipeSchema = {
  type: 'object',
  properties: {
    x1: coordinates, y1: coordinates, x2: coordinates, y2: coordinates,
    durationMs: { type: 'integer', minimum: 100, maximum: 1500, default: 300 }
  },
  required: ['x1', 'y1', 'x2', 'y2'],
  additionalProperties: false
};
const readOnly = { readOnlyHint: true, destructiveHint: false, openWorldHint: false };
const inputAction = { readOnlyHint: false, destructiveHint: true, openWorldHint: true };

export function createAndroidTools({ run, device, allowInput = false, installApk, apkSha256, launchPackage }) {
  if (device !== undefined && !validSerial(device)) throw new Error('Invalid Android device serial.');
  if (allowInput && !device) throw new Error('UI input requires a configured Android device.');
  if (installApk !== undefined || apkSha256 !== undefined) {
    if (!device || !validApkPath(installApk) || !validDigest(apkSha256)) throw new Error('APK installation requires a selected device, an absolute local .apk path and its SHA-256 digest.');
  }
  if (launchPackage !== undefined && (!device || !validPackageName(launchPackage))) {
    throw new Error('App launch requires a selected device and a valid Android application ID, such as com.example.app.');
  }

  const tools = new Map();
  let lastScreen;
  function add(name, description, inputSchema, annotations, call) {
    tools.set(name, { definition: { name, description, inputSchema, annotations }, call });
  }

  async function selectedTransport(signal) {
    const output = await run(['devices', '-l'], { signal });
    signal?.throwIfAborted();
    const devices = authorizedDevices(output, device);
    if (devices.length !== 1 || !devices[0].id) {
      throw new Error('Reconnect the selected Android device. Glove needs a unique transport ID from current platform-tools.');
    }
    return devices[0].id;
  }

  add('android_list_devices', 'List authorized Android devices on the local ADB server. If a device is configured, list only that device.', emptySchema, readOnly, async (_args, signal) => {
    const output = await run(['devices', '-l'], { signal });
    const devices = authorizedDevices(output, device).map(({ serial, model, connection }) => ({ serial, model, connection }));
    return { content: [{ type: 'text', text: JSON.stringify({ devices }) }], structuredContent: { devices } };
  });

  if (device) {
    add('android_screenshot', 'Capture the configured Android screen as a PNG. Use only on a device whose screen may be shared with this client.', emptySchema, readOnly, async (_args, signal) => {
      lastScreen = undefined;
      const transport = await selectedTransport(signal);
      const png = await run(['-t', transport, 'exec-out', 'screencap', '-p'], { signal, maxBuffer: MAX_SCREEN_BYTES });
      signal?.throwIfAborted();
      const size = dimensions(png);
      if (allowInput) lastScreen = { ...size, transport, capturedAt: performance.now() };
      return { content: [{ type: 'image', mimeType: 'image/png', data: png.toString('base64') }] };
    });
  }

  if (installApk) {
    add('android_install_apk', 'Install or update the single APK approved in the owner configuration on the selected device. Android checks its signature and upgrade policy.', emptySchema, inputAction, async (_args, signal) => {
      lastScreen = undefined;
      const transport = await selectedTransport(signal);
      await withVerifiedApk(installApk, apkSha256, signal, async copy => {
        // Check the transport again after reading a potentially large local file.
        if (await selectedTransport(signal) !== transport) throw new Error('The device connection changed. Retry after checking the selected device.');
        const result = await run(['-t', transport, 'install', '--user', 'current', '-r', copy], { signal, timeout: 120_000 });
        if (!/^Success\s*$/m.test(result.toString('utf8'))) throw new Error('Android did not confirm installation. Check the device before retrying.');
      });
      return { content: [{ type: 'text', text: `Installed the approved APK. SHA-256 ${apkSha256.toLowerCase()}.` }] };
    });
  }

  if (launchPackage) {
    add('android_launch_app', `Open the launcher activity for the configured app ${launchPackage} on the selected device.`, emptySchema, inputAction, async (_args, signal) => {
      lastScreen = undefined;
      const transport = await selectedTransport(signal);
      const intent = ['-a', 'android.intent.action.MAIN', '-c', 'android.intent.category.LAUNCHER'];
      const resolve = await run(['-t', transport, 'shell', 'cmd', 'package', 'resolve-activity', '--brief',
        '--user', 'current', ...intent, '-p', launchPackage], { signal });
      const component = resolve.toString('utf8').trim().split(/\r?\n/).at(-1);
      const [owner, activity, extra] = component.split('/');
      if (owner !== launchPackage || extra !== undefined || !/^\.?[A-Za-z_$][A-Za-z0-9_.$]*$/.test(activity ?? '')) {
        throw new Error('The selected app has no available launcher activity for the current Android user.');
      }
      signal?.throwIfAborted();
      const result = await run(['-t', transport, 'shell', 'am', 'start', '-W', '--user', 'current',
        ...intent, '-n', `'${component}'`], { signal, timeout: 30_000 });
      const output = result.toString('utf8');
      if (!/^Status:\s*ok\s*$/m.test(output) || /^Error[: ]/m.test(output)) throw new Error('Android could not open the selected app. Check that it is installed for the current user and has a launcher activity.');
      return { content: [{ type: 'text', text: `Android opened ${launchPackage}. Capture a screenshot to verify the screen.` }] };
    });
  }

  if (allowInput) {
    async function useScreenshot(points, signal) {
      if (!lastScreen || performance.now() - lastScreen.capturedAt > 30000) {
        throw new Error('Capture a fresh screenshot before using coordinates.');
      }
      if (points.some(([x, y]) => x >= lastScreen.width || y >= lastScreen.height)) {
        throw new Error('The coordinates must be inside the latest screenshot.');
      }
      const screen = lastScreen;
      lastScreen = undefined;
      if (await selectedTransport(signal) !== screen.transport || performance.now() - screen.capturedAt > 30000) {
        throw new Error('The device connection or screenshot changed. Capture a fresh screenshot before sending input.');
      }
      return screen.transport;
    }
    add('android_tap', 'Tap a coordinate on the configured Android device. First capture a screenshot, then choose a pixel in that screenshot. A tap can change app state.', tapSchema, inputAction, async ({ x, y }, signal) => {
      const transport = await useScreenshot([[x, y]], signal);
      await run(['-t', transport, 'shell', 'input', 'tap', String(x), String(y)], { signal });
      return { content: [{ type: 'text', text: 'Tap sent. Capture a screenshot to check the result.' }] };
    });
    add('android_swipe', 'Swipe between two pixels on the configured Android device. First capture a screenshot, then choose both points in that screenshot. A swipe can change app state.', swipeSchema, inputAction, async ({ x1, y1, x2, y2, durationMs = 300 }, signal) => {
      const transport = await useScreenshot([[x1, y1], [x2, y2]], signal);
      await run(['-t', transport, 'shell', 'input', 'swipe', ...[x1, y1, x2, y2, durationMs].map(String)], { signal });
      return { content: [{ type: 'text', text: 'Swipe sent. Capture a screenshot to check the result.' }] };
    });
    add('android_back', 'Press Android Back once on the configured device. This may navigate away from the current screen.', emptySchema, inputAction, async (_args, signal) => {
      lastScreen = undefined;
      const transport = await selectedTransport(signal);
      await run(['-t', transport, 'shell', 'input', 'keyevent', '4'], { signal });
      return { content: [{ type: 'text', text: 'Back sent. Capture a screenshot to check the result.' }] };
    });
  }

  return tools;
}
