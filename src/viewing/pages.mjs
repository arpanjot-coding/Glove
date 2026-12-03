// Original Glove code. MIT licensed.
import { brandSvg } from '../brand/mark.mjs';

import { escapeHtml, phoneLanguage, scriptString } from '../phone/language.mjs';

const style = `:root{color-scheme:light;font:16px system-ui,sans-serif;color:#17262c;background:#f4f6fa}body{max-width:620px;margin:30px auto;padding:0 22px;line-height:1.55}.brand{display:flex;align-items:center;gap:10px;font-size:20px;font-weight:700}.brand svg{display:block;width:34px;height:34px}h1{font-size:30px;letter-spacing:-1px}h2{font-size:20px}a{color:#2563eb}button,.button{display:inline-block;border:0;border-radius:12px;padding:14px 20px;background:#2563eb;color:white;font:600 17px system-ui;text-decoration:none;cursor:pointer;margin:8px 8px 8px 0}button:disabled{opacity:.5;cursor:default}.secondary{background:#edf2ff;color:#254b91}.card{background:white;padding:22px;border:1px solid #e1e6ef;border-radius:20px;margin:20px 0}.muted{color:#52646b}.fingerprint{font:12px ui-monospace,monospace;overflow-wrap:anywhere}li{margin:12px 0}video{width:100%;max-height:45vh;background:#182528;border-radius:10px}#status{font-weight:600}code{overflow-wrap:anywhere}`;
function layout(locale, title, content) {
  return `<!doctype html><html lang="${locale.lang}" dir="${locale.dir}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(title)} · Glove</title><style>${style}</style></head><body><header class="brand"><span aria-hidden="true">${brandSvg}</span>Glove</header>${content}</body></html>`;
}

export function setupPage({secureUrl, profilePath, fingerprint, rootName}, locale = phoneLanguage()) {
  const h = key => escapeHtml(locale.messages[key]);
  const original = phoneLanguage().messages;
  const englishWarning = locale.lang === 'en' ? '' : `<details lang="en" dir="ltr"><summary>Certificate verification · English</summary>
<p>${escapeHtml(original.httpWarning)}</p><p>${escapeHtml(original.desktopReference)}</p><p>${escapeHtml(original.compare)}</p>
<p><strong>${escapeHtml(original.stopWarning)}</strong> ${escapeHtml(original.notEnough)}</p><p>${escapeHtml(original.verified)}</p></details>`;
  return layout(locale, locale.messages.setupTitle, `
<h1>${h('view')}</h1><p>${h('viewIntro')}</p>
<div class="card"><h2>${h('verify')}</h2><p><strong>${h('httpWarning')}</strong></p>
<ol>
<li>${h('desktopReference')}</li>
<li><a class="button" href="${escapeHtml(profilePath)}">${h('downloadProfile')}</a><p>${h('pendingProfile')} <strong>${h('doNotInstall')}</strong></p></li>
<li>${h('compare')}</li>
<li><strong>${h('stopWarning')}</strong> ${h('notEnough')}</li>
<li>${h('verified')}</li><li>${h('returnSafari')}</li>
</ol>${englishWarning}<a class="button" href="${escapeHtml(secureUrl)}">${h('secure')}</a>
<p class="muted">${h('reference')}</p><p class="fingerprint" dir="ltr">${escapeHtml(fingerprint)}</p><p>${h('certName')}: <strong dir="auto">${escapeHtml(rootName)}</strong></p></div>
<p>${h('removeProfile')}</p><p class="muted">${h('localAccess')}</p>
<p><a href="https://support.apple.com/en-us/102390" hreflang="en">${h('appleGuide')}</a></p><p class="muted">${h('securePage')}: <code dir="ltr">${escapeHtml(secureUrl)}</code></p>`);
}

export function screenPage({scriptPath}, locale = phoneLanguage()) {
  const h = key => escapeHtml(locale.messages[key]);
  return layout(locale, locale.messages.screenTitle, `<h1>${h('shareIphone')}</h1><p>${h('captureIntro')}</p><div class="card"><p id="status" role="status" aria-live="polite">${h('checking')}</p><button id="start" disabled>${h('startScreen')}</button><button id="stop" class="secondary" disabled>${h('stop')}</button><video id="preview" autoplay muted playsinline hidden></video></div><p>${h('restart')}</p><p class="muted">${h('httpsRequired')}</p><script src="${escapeHtml(scriptPath)}" defer></script>`);
}


export function screenScriptFor(locale) {
  const js = key => scriptString(locale.messages[key]);
  return `
(() => {
  const status = document.getElementById('status');
  const start = document.getElementById('start');
  const stop = document.getElementById('stop');
  const preview = document.getElementById('preview');
  const base = location.pathname.replace(/\\/?$/, '/');
  let peer, stream, sessionId, stopped = true, timeout, finishIce, generation = 0, canStart = false;
  let stopRequest = Promise.resolve();
  const show = text => status.textContent = text;
  const request = async (route, body, keepalive = false) => {
    const options = {cache:'no-store', signal:AbortSignal.timeout(8000)};
    if (body !== undefined) Object.assign(options, {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),keepalive});
    const response = await fetch(base + route, options);
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.error || ${js('failed')} + ' (' + response.status + ').');
    }
    return response.json();
  };
  function end(message, keepalive = false) {
    generation++;
    stopped = true;
    clearTimeout(timeout);
    if (sessionId) stopRequest = request('stop', {sessionId}, keepalive).catch(() => {});
    finishIce?.();
    const oldStream = stream;
    stream = undefined;
    peer?.close(); peer = undefined;
    oldStream?.getTracks().forEach(track => {track.onended = null; track.stop();});
    preview.srcObject = null; preview.hidden = true;
    stop.disabled = true; start.disabled = !canStart;
    sessionId = undefined;
    show(message);
  }
  function waitForIce(pc) {
    if (pc.iceGatheringState === 'complete') return Promise.resolve();
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => finish(new Error(${js('timeout')})), 15000);
      function finish(error) {
        clearTimeout(timer);
        pc.removeEventListener('icegatheringstatechange', change);
        finishIce = undefined;
        if (error) reject(error); else resolve();
      }
      function change() {if (pc.iceGatheringState === 'complete') finish();}
      finishIce = finish;
      pc.addEventListener('icegatheringstatechange', change);
      change();
    });
  }
  async function poll(id, pc, startedAt) {
    if (stopped || sessionId !== id) return;
    try {
      const result = await request('answer?sessionId=' + encodeURIComponent(id));
      if (stopped || sessionId !== id || peer !== pc) return;
      if (result.answer && !pc.remoteDescription) {
        await pc.setRemoteDescription(result.answer);
        if (stopped || sessionId !== id || peer !== pc) return;
        show(${js('connecting')});
      }
      if (!pc.remoteDescription && performance.now() - startedAt > 60000) throw new Error(${js('desktopTimeout')});
      // Polling remains active after the answer as the session heartbeat. A
      // closed tab or lost network then releases the desktop session lease.
      timeout = setTimeout(() => poll(id, pc, startedAt), pc.remoteDescription ? 2000 : 700);
    } catch (error) {if (!stopped && sessionId === id) end(error.message);}
  }
  start.onclick = async () => {
    const run = ++generation;
    start.disabled = true; stop.disabled = false; stopped = false;
    show(${js('picker')});
    try {
      // This call must stay directly within the user gesture, before any await.
      const capture = navigator.mediaDevices.getDisplayMedia({video:true,audio:false});
      const captured = await capture;
      if (stopped || run !== generation) {captured.getTracks().forEach(track => track.stop()); return;}
      stream = captured;
      if (!stream.getVideoTracks().length) throw new Error(${js('noTrack')});
      const pc = peer = new RTCPeerConnection({iceServers:[]});
      const id = sessionId = crypto.randomUUID();
      stream.getTracks().forEach(track => {pc.addTrack(track,stream);track.onended = () => end(${js('stopped')});});
      preview.srcObject = stream; preview.hidden = false;
      pc.onconnectionstatechange = () => {
        if (stopped || sessionId !== id) return;
        if (pc.connectionState === 'connected') show(${js('active')});
        if (pc.connectionState === 'failed') end(${js('videoFailed')});
        if (pc.connectionState === 'disconnected') show(${js('interrupted')});
      };
      show(${js('preparing')});
      const offer = await pc.createOffer();
      if (stopped || run !== generation) return;
      await pc.setLocalDescription(offer);
      if (stopped || run !== generation) return;
      await waitForIce(pc);
      await stopRequest;
      if (stopped || run !== generation) return;
      await request('offer', {sessionId:id,sdp:pc.localDescription.sdp});
      if (stopped || run !== generation) return;
      show(${js('waiting')});
      poll(id, pc, performance.now());
    } catch (error) {
      if (!stopped && run === generation) end(error.name === 'NotAllowedError' ? ${js('declined')} : (error.message || ${js('captureFailed')}));
    }
  };
  stop.onclick = () => end(${js('stopped')});
  window.addEventListener('pagehide', () => {
    // The lease also handles process termination or a failed keepalive.
    end(${js('stopped')}, true);
  });
  if (!window.isSecureContext) {
    show(${js('insecure')});
  } else if (typeof navigator.mediaDevices?.getDisplayMedia !== 'function') {
    show(${js('unsupported')});
  } else if (typeof RTCPeerConnection !== 'function') {
    show(${js('unsupportedVideo')});
  } else {
    canStart = true;
    start.disabled = false;
    show(${js('ready')});
  }
})();
`;
}

export const screenScript = screenScriptFor(phoneLanguage());
