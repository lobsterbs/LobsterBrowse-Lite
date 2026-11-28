/* builder124.cjs - r124 FOLLOW-UP FOLIF COMPOSER over r123
 * Base: LobsterBrowse-Lite-r123.html (md5 e376b3e9f43bc13065d6fcf9b2502916) at /tmp/lb/r123.html
 * Out:  /tmp/lb/r124.html
 * The r123 field export convicted the folwr replay: the follow-up yo on the esg thread answered
 * 200 text/html with 310464 bytes, only 8 bytes off the esg boot folwr response (310472), while a
 * fresh yo thread boots at 114889 bytes, so folwr is STATE-BOUND (srtst/mstk) and ignores the swapped
 * q=. The real follow-up channel is the adl-shaped folif with the prompt in q= (real-Chrome oracle).
 * Splices: S1 badge, S2 version, S3 fuLane dispatcher + fuSclifTokens + fuSclif (folwr replay lane
 *          removed as convicted), S4 build note.
 * Gates: base pin, span anchors, splice application, reverse byte-exact, EVERY-BLOCK-PARSE
 *        fail-set parity, token gates, note hygiene, vm decision-table mocks on the shipped fuLane block.
 */
const fs = require('fs');
const crypto = require('crypto');
const vm = require('vm');
const BASE = '/tmp/lb/r123.html';
const OUT = '/tmp/lb/r124.html';
const PIN = 'e376b3e9f43bc13065d6fcf9b2502916';
const md5 = (t) => crypto.createHash('md5').update(t).digest('hex');
const fails = [];
function gate(name, cond) {
  console.log((cond ? 'PASS ' : 'FAIL ') + name);
  if (!cond) fails.push(name);
}

let s = fs.readFileSync(BASE, 'utf8');
const base = s;
gate('base-md5-pin', md5(s) === PIN);

/* ---------- splice helpers ---------- */
const applied = [];
function rep(name, oldStr, newStr) {
  const n = s.split(oldStr).length - 1;
  if (n !== 1) { gate('anchor-unique:' + name, false); return; }
  s = s.replace(oldStr, newStr);
  applied.push([name, oldStr, newStr]);
  gate('anchor-unique:' + name, true);
}

/* ---------- S1: badge ---------- */
rep('S1-badge', "build rv-r123", "build rv-r124");

/* ---------- S2: version ---------- */
rep('S2-version', "zl-ship106", "zl-ship107");

/* ---------- S3: fuLane dispatcher + folif composer (replaces the convicted folwr replay) ---------- */
const S3_ANCHOR = '    /* r123: same-conversation v2.';
{
  const na = s.split(S3_ANCHOR).length - 1;
  gate('s3-anchor-unique', na === 1);
  const a = s.indexOf(S3_ANCHOR);
  const b = s.indexOf('    function fuAdlFrames', a);
  gate('s3-span-valid', a >= 0 && b > a && b - a < 6000);
  const S3_OLD = s.slice(a, b);
  const S3_NEW =
`    /* r124: the follow-up folif composer. The r123 field export convicted the folwr replay: the follow-up yo on the esg thread answered 200 text/html with 310464 bytes, only 8 bytes off the esg boot folwr response (310472) while a fresh yo thread boots at 114889 bytes, so folwr is STATE-BOUND: it re-serves the current thread state from srtst/mstk and ignores the swapped q= (the folwr q= is the query that created the thread), and a follow-up answer can never come from it. The real follow-up channel is the adl-shaped folif with the prompt in q= (the real-Chrome oracle: srtst, ei, yv=3, aep=107, cs=1, sca_esv, source=hp, udm=50, stkp=0, csuir=0, elrc, fresh mstk per request, q=, ved, async=_fmt:adl,_snbasecss,_xsrf, headers x-dos-behavior Embed and x-sg-e 1). r124 composes THAT folif at Enter time from live page tokens: srtst, ei, sca_esv and ved from the captured boot folwr url; elrc from the data-async-elrc attrs; the freshest data-mstk in the thread; the data-async-folif-xsrf-token attr or google.xsrf; window.baseCssUrl. The response goes through the shipped adl hexlen parser and the host-first container injector; any missing token, non-adl body, zero writes or network error falls back to the fresh-search post, so r124 can never be worse than r123. */
    function fuNav(text, ta) {
      if (fuNavDone) { fuLog('fu-nav', 'blocked second'); return; }
      if (fuSclState === 1) { fuLog('fu-nav', 'blocked scl in flight'); return; }
      try { window.__zlLastPrompt = text; } catch (e) {}
      var tk = null;
      try { tk = fuSclifTokens(); } catch (eT) { tk = null; }
      if (tk) { fuSclif(text, ta, tk); return; }
      if (fuFolifUrl) { fuScl(text); return; }
      fuFresh(text);
    }
    function fuSclifTokens() {
      var tk = { srtst: '', ei: '', sca_esv: '', ved: '', elrc: '', mstk: '', xsrf: '', base: '' };
      var w = '';
      try { w = String(fuSclwrUrl || ''); } catch (e) { w = ''; }
      try { tk.srtst = (w.match(/[?&]srtst=([^&]*)/) || ['', ''])[1] || ''; } catch (e) {}
      try { tk.ei = (w.match(/[?&]ei=([^&]*)/) || ['', ''])[1] || ''; } catch (e) {}
      try { tk.sca_esv = (w.match(/[?&]sca_esv=([^&]*)/) || ['', ''])[1] || ''; } catch (e) {}
      try { tk.ved = (w.match(/[?&]ved=([^&]*)/) || ['', ''])[1] || ''; } catch (e) {}
      try { if (!tk.ei) { var ed = document.querySelector('[data-ei]'); if (ed) tk.ei = String(ed.getAttribute('data-ei') || ''); } } catch (e) {}
      try { var els = document.querySelectorAll('[data-async-elrc]'); if (els && els.length) tk.elrc = String(els[els.length - 1].getAttribute('data-async-elrc') || ''); } catch (e) {}
      try { var ms = document.querySelectorAll('[data-mstk]'); if (ms && ms.length) tk.mstk = String(ms[ms.length - 1].getAttribute('data-mstk') || ''); } catch (e) {}
      try { var xe = document.querySelector('[data-async-folif-xsrf-token]'); if (xe) tk.xsrf = String(xe.getAttribute('data-async-folif-xsrf-token') || ''); if (!tk.xsrf) { var gg = window.google; if (gg && gg.xsrf && gg.xsrf.h2BS7e) tk.xsrf = String(gg.xsrf.h2BS7e); } } catch (e) {}
      try { if (window.baseCssUrl) tk.base = String(window.baseCssUrl); } catch (e) {}
      var missing = [];
      if (!tk.srtst) missing.push('srtst');
      if (!tk.ei) missing.push('ei');
      if (!tk.sca_esv) missing.push('sca_esv');
      if (!tk.elrc) missing.push('elrc');
      if (!tk.mstk) missing.push('mstk');
      if (!tk.xsrf) missing.push('xsrf');
      if (!tk.base) missing.push('basecss');
      if (missing.length) { fuLog('fu-sclif', 'missing ' + missing.join('+')); return null; }
      return tk;
    }
    function fuSclif(text, ta, tk) {
      fuSclState = 1;
      var u = 'https://www.google.com/async/folif?srtst=' + tk.srtst + '&ei=' + tk.ei + '&yv=3&aep=107&cs=1&sca_esv=' + tk.sca_esv + '&source=hp&udm=50&stkp=0&csuir=0&elrc=' + tk.elrc + '&mstk=' + tk.mstk + '&q=' + encodeURIComponent(text) + (tk.ved ? ('&ved=' + tk.ved) : '') + '&async=_fmt:adl,_snbasecss:' + encodeURIComponent(tk.base) + ',_xsrf:' + encodeURIComponent(tk.xsrf);
      fuLog('fu-sclif', 'q=' + String(text).slice(0, 60) + ' len=' + String(text).length + ' lane=folif url=' + u.slice(0, 160));
      try {
        fetch(u, { headers: { 'x-dos-behavior': 'Embed', 'x-sg-e': '1' } }).then(function (r) {
          var ct = '';
          try { ct = String(r.headers.get('content-type') || '').slice(0, 40); } catch (e) {}
          fuLog('fu-sclif-res', 'st=' + r.status + ' ct=' + ct);
          return r.text();
        }).then(function (tx) {
          fuLog('fu-sclif-body', 'len=' + (tx ? tx.length : 0) + ' head=' + String(tx || '').slice(0, 300).replace(/\\s+/g, ' '));
          var frames = fuAdlFrames(String(tx || ''));
          var types = {}, writes = 0;
          for (var i = 0; i < frames.length; i++) { var k = frames[i].t || 'message'; types[k] = (types[k] || 0) + 1; if (frames[i].t === 'write_to_target_document') writes++; }
          fuLog('fu-sclif-frames', 'n=' + frames.length + ' writes=' + writes + ' types=' + JSON.stringify(types).slice(0, 240));
          var put = fuSclInject(frames);
          if (put > 0) {
            fuSclState = 0;
            fuLog('fu-sclif', 'ok put=' + put + ' same-conversation continues');
            try { if (ta && ta.value) { ta.value = ''; if (typeof Event === 'function') ta.dispatchEvent(new Event('input')); } } catch (eC) {}
            try { window.scrollTo(0, 1000000000); var sc = document.querySelector('div[role=main]'); if (sc && sc.scrollTo) sc.scrollTo(0, 1000000000); } catch (eS) {}
            return;
          }
          fuLog('fu-sclif', 'zero writes, fallback fresh');
          fuFresh(text);
        }).catch(function (e) {
          fuLog('fu-sclif-err', String((e && e.message) || e).slice(0, 140) + ' fallback fresh');
          fuFresh(text);
        });
      } catch (e) {
        fuLog('fu-sclif-err', String((e && e.message) || e).slice(0, 140) + ' fallback fresh');
        fuFresh(text);
      }
    }
    function fuFresh(text) {
      fuNavDone = 1;
      var u = 'https://www.google.com/search?q=' + encodeURIComponent(text) + '&udm=50';
      fuLog('fu-nav', 'q=' + String(text).slice(0, 60) + ' len=' + String(text).length + ' lane=post');
      try { post({ t: 'n', u: u }); } catch (e) { fuLog('fu-nav-err', String((e && e.message) || e).slice(0, 80)); }
    }
`;
  rep('S3-funav', S3_OLD, S3_NEW);
}

/* ---------- S4: build note ---------- */
const NOTE = "r124 (FOLLOW-UP FOLIF COMPOSER: the r123 field export convicted the folwr replay: the operator typed the follow-up yo on the esg thread, the replay answered 200 text/html with 310464 bytes, only 8 bytes off the esg boot folwr response (310472) while a fresh yo thread boots at 114889 bytes, and the body head declares the same session-thread id with the same container structure, so the folwr endpoint is STATE-BOUND: it re-serves the current thread state from srtst and mstk and ignores the swapped q= (the folwr q= is the query that created the thread), meaning a follow-up answer can never come from a q-swapped folwr; the real follow-up channel is the adl-shaped folif with the prompt in q= (the real-Chrome oracle: srtst, ei, yv=3, aep=107, cs=1, sca_esv, source=hp, udm=50, stkp=0, csuir=0, elrc, fresh mstk per request, q=, ved, async=_fmt:adl,_snbasecss,_xsrf, headers x-dos-behavior Embed and x-sg-e 1), so r124 composes THAT folif at Enter time from live page tokens (srtst, ei, sca_esv and ved from the captured boot folwr url; elrc from the data-async-elrc attrs, the freshest data-mstk in the thread, the data-async-folif-xsrf-token attr or google.xsrf, window.baseCssUrl) and feeds the response to the shipped adl hexlen parser and host-first container injector, with zero-navigation success keeping the conversation, clearing the composer and allowing the next follow-up; any missing token, non-adl body, zero writes or network error falls back to the fresh-search post, so r124 can never be worse than r123; the convicted q-swapped folwr replay lane is removed, the folwr harvest stays (token source and the share url shim); new witnesses: fu-sclif (composed url head, missing-token list, outcome), fu-sclif-res, fu-sclif-body (300-char head), fu-sclif-frames, fu-sclif-err; honest bound: the vessel folif response body is still uncaptured, if google serves the greeting-binary flavor or an error page the fallback fires and the fu-sclif lines name it exactly; next export read fu-sclif first, then fu-sclif-body, then fu-sclif-frames, then the fu lines as before)";
{
  const a = s.indexOf("+ Q + 'r123 (");
  gate('note-anchor-found', a >= 0);
  if (a >= 0) {
    const b = s.indexOf(")' + Q + NL;", a);
    gate('note-end-found', b > a);
    s = s.slice(0, a) + "+ Q + '" + NOTE + "'" + s.slice(b + 2);
    applied.push(['S4-note', '', '']);
  }
}

/* ---------- static gates ---------- */
gate('splices-applied-4', applied.length === 4);

/* reverse byte-exact */
{
  let r = s;
  for (let i = applied.length - 1; i >= 0; i--) {
    const [name, oldStr, newStr] = applied[i];
    if (name === 'S4-note') continue;
    const n = r.split(newStr).length - 1;
    if (n !== 1) { gate('reverse-anchor:' + name, false); continue; }
    r = r.replace(newStr, oldStr);
  }
  {
    const a = r.indexOf("+ Q + 'r124 (");
    const b = r.indexOf(")' + Q + NL;", a);
    const oldA = base.indexOf("+ Q + 'r123 (");
    const oldB = base.indexOf(")' + Q + NL;", oldA);
    r = r.slice(0, a) + base.slice(oldA, oldB + 2) + r.slice(b + 2);
  }
  gate('reverse-byte-exact', md5(r) === PIN);
}

/* EVERY-BLOCK-PARSE fail-set parity */
function scriptBlocks(t) {
  const re = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
  const out = []; let m;
  while ((m = re.exec(t))) out.push(m[1]);
  return out;
}
function failSet(t) {
  const f = [];
  scriptBlocks(t).forEach((c, i) => { try { new Function(c); } catch (e) { f.push(i + 1); } });
  return f;
}
{
  const fb = failSet(base), fo = failSet(s);
  gate('block-count', scriptBlocks(s).length === scriptBlocks(base).length);
  gate('fail-set-parity', JSON.stringify(fb) === JSON.stringify(fo));
  console.log('  fail sets: base=[' + fb + '] out=[' + fo + ']');
}

/* token gates */
{
  const cnt = (p) => s.split(p).length - 1;
  gate('tok-rv-r124', cnt('rv-r124') === 1);
  gate('tok-rv-r123-gone', cnt('rv-r123') === 0);
  gate('tok-ship107', cnt('zl-ship107') === 1);
  gate('tok-ship106-gone', cnt('zl-ship106') === 0);
  gate('tok-fuSclif', cnt('function fuSclif(') === 1);
  gate('tok-fuSclifTokens', cnt('function fuSclifTokens') === 1);
  gate('tok-fuSclwr-gone', cnt('function fuSclwr(') === 0);
  gate('tok-fuFresh8', cnt('fuFresh(text)') === 8);
  gate('tok-sclif-logs', cnt('fu-sclif') >= 6);
  gate('tok-dosbeh', cnt("'x-dos-behavior': 'Embed'") === 2);
  gate('tok-notaturn-gone', cnt('not a turn chunk') === 0);
  gate('tok-funav-one', cnt('function fuNav(') === 1);
  gate('tok-inline-flex-fallback', cnt("var want = has ? 'inline-flex' : '';") === 1);
  gate('tok-oeueve', cnt('uMMzHc OEueve u7hiGb') >= 2);
  gate('tok-globe', cnt('TOOLBAR_GLOBE') === 2);
  gate('tok-itirge', cnt('textarea.ITIRGe') === 1);
}
/* note hygiene */
{
  const a = s.indexOf("+ Q + 'r124 (");
  const b = s.indexOf(")' + Q + NL;", a);
  const note = s.slice(a + 7, b);
  gate('note-no-doublequote', note.indexOf('"') < 0);
  gate('note-no-backtick', note.indexOf('`') < 0);
  gate('note-no-apostrophe', note.indexOf("'") < 0);
  gate('note-no-closetag', note.indexOf('</') < 0);
  gate('note-single-line', note.indexOf('\n') < 0);
}
fs.writeFileSync(OUT + '.debug', s);

/* ---------- vm decision-table mocks on the exact shipped fuLane block ---------- */
function blockSrc(t) {
  const a = t.indexOf('(function fuLane() {');
  const b = t.indexOf('})();', a);
  return t.slice(a, b + 4);
}

function makeEl(tag, attrs) {
  attrs = attrs || {};
  const el = {
    tagName: (tag || 'div').toUpperCase(), nodeType: 1,
    children: [], childNodes: [], attrs: {}, listeners: {},
    className: attrs.cls || '', value: attrs.value || '', disabled: !!attrs.disabled,
    style: {}, parentNode: null, isConnected: true, parentElement: null,
    get firstChild() { return this.childNodes[0] || null; },
    getAttribute(n) { if (n === 'class') return this.className; if (n in this.attrs) return this.attrs[n]; return null; },
    setAttribute(n, v) { this.attrs[n] = String(v); if (n === 'class') this.className = String(v); },
    appendChild(c) {
      if (c.parentNode && c.parentNode.removeChild) { try { c.parentNode.removeChild(c); } catch (e) {} }
      this.childNodes.push(c); this.children.push(c); c.parentNode = this; c.parentElement = this; return c;
    },
    removeChild(c) { const i = this.childNodes.indexOf(c); if (i >= 0) { this.childNodes.splice(i, 1); const j = this.children.indexOf(c); if (j >= 0) this.children.splice(j, 1); } return c; },
    addEventListener(t2, f) { (this.listeners[t2] = this.listeners[t2] || []).push(f); },
    getBoundingClientRect() { return { left: 0, top: 0, width: 0, height: 0 }; },
    querySelector() { return null; }, querySelectorAll() { return []; },
  };
  for (const k in attrs.attrs || {}) { el.attrs[k] = attrs.attrs[k]; }
  return el;
}

function parseFragmentStub(html) {
  const root = makeEl('div');
  let inner = html;
  const wrap = '<div id="zlx">';
  if (html.indexOf(wrap) === 0 && html.slice(-6) === '</div>') inner = html.slice(wrap.length, html.length - 6);
  const re = /<(\w+)((?:\s+[\w-]+="[^"]*")*)\s*\/?>/g; let m;
  while ((m = re.exec(inner))) {
    const el = makeEl(m[1]);
    const attrRe = /([\w-]+)="([^"]*)"/g; let am;
    while ((am = attrRe.exec(m[2]))) el.setAttribute(am[1], am[2]);
    root.appendChild(el);
  }
  return root;
}

function makeHarness(cfg) {
  const logs = [], posts = [], intervals = [];
  const threadEl = makeEl('div'); threadEl.setAttribute('data-session-thread-id', 'TID');
  const taEl = makeEl('textarea', { cls: 'ITIRGe' });
  const sendBtn = makeEl('button', { cls: 'uMMzHc Z3UdVc IbS5tc wdK4Nc u7hiGb', disabled: true });
  sendBtn.setAttribute('aria-label', 'Send');
  const hostEl = makeEl('div', { cls: 'tonYlb' });
  const cidMap = {};
  if (cfg.cidHost) cidMap[cfg.cidHost] = makeEl('div', { attrs: { 'data-container-id': cfg.cidHost } });
  const sclif = cfg.sclif || null;
  const elrcEls = [], mstkEls = [];
  let eiEl = null, xsrfEl = null;
  if (sclif) {
    if (sclif.ei) { eiEl = makeEl('div'); eiEl.setAttribute('data-ei', sclif.ei); }
    (sclif.elrcs || (sclif.elrc ? [sclif.elrc] : [])).forEach((v) => { const e = makeEl('div'); e.setAttribute('data-async-elrc', v); elrcEls.push(e); });
    (sclif.mstks || (sclif.mstk ? [sclif.mstk] : [])).forEach((v) => { const e = makeEl('div'); e.setAttribute('data-mstk', v); mstkEls.push(e); });
    if (sclif.xsrf) { xsrfEl = makeEl('div'); xsrfEl.setAttribute('data-async-folif-xsrf-token', sclif.xsrf); }
  }
  const res = (body, st) => ({
    status: st || 200,
    headers: { get: (n) => (n === 'content-type' ? 'text/plain' : null) },
    clone() { return res(body, st); },
    text() { return Promise.resolve(body); },
  });
  const sandbox = {
    console: { error: function () {}, log: function () {}, warn: function () {} },
    flog: (c, d) => logs.push(String(c) + ' ' + String(d)),
    post: (m) => posts.push(m),
    fetch: (u, o) => {
      (sandbox.__reqs = sandbox.__reqs || []).push(String(u));
      (sandbox.__reqso = sandbox.__reqso || []).push(o || null);
      if (cfg.fetchMode === 'reject') return Promise.reject(new Error('relay down'));
      const body = cfg.bodies && cfg.bodies.length ? cfg.bodies.shift() : (cfg.body !== undefined ? cfg.body : 'boot-ok');
      return Promise.resolve(res(body));
    },
    navigator: { sendBeacon: function () { return true; } },
    MutationObserver: class { observe() {} disconnect() {} takeRecords() { return []; } },
    DOMParser: class { parseFromString(html) { const root = parseFragmentStub(html); this.doc = { getElementById: () => root }; return this.doc; } },
    setInterval: (fn) => { intervals.push(fn); return intervals.length; },
    clearInterval: () => {},
    setTimeout: (fn) => { try { fn(); } catch (e) {} return 0; },
    clearTimeout: () => {},
    getComputedStyle: () => ({ display: 'none', visibility: '', opacity: '' }),
    document: {
      querySelector(sel) {
        if (sel === '[data-session-thread-id]') return threadEl;
        if (sel === 'textarea' || sel === 'textarea.ITIRGe') return taEl;
        if (sel === 'div.tonYlb') return hostEl;
        if (sel === '[data-ei]') return eiEl;
        if (sel === '[data-async-folif-xsrf-token]') return xsrfEl;
        const m = /^div\[data-container-id="([^"]*)"\]$/.exec(sel);
        if (m && cidMap[m[1]]) return cidMap[m[1]];
        return null;
      },
      querySelectorAll(sel) {
        if (sel === 'textarea') return [taEl];
        if (sel === 'button,[role=button]') return [sendBtn];
        if (sel === '[data-async-elrc]') return elrcEls;
        if (sel === '[data-mstk]') return mstkEls;
        return [];
      },
      documentElement: makeEl('html'),
      body: makeEl('body'),
      addEventListener() {},
    },
  };
  sandbox.window = sandbox;
  if (sclif && sclif.base) sandbox.baseCssUrl = sclif.base;
  return { sandbox, logs, posts, intervals, threadEl, taEl, sendBtn, hostEl, cidMap };
}

const FOLIF_URL = 'https://www.google.com/async/folif?srtst=x&ei=E&yv=3&cs=1&source=hp&udm=50&q=1-1&async=_fmt:adl,_snbasecss:https://s,_xsrf:tok';
const FOLIF_BAD = 'https://www.google.com/async/folif?xsrf=t&async=_basejs:pp';
const FOLWR_URL = 'https://www.google.com/async/folwr?srtst=AHP7uf7TEST%3A1795905443600&garc=g&mlro=m&mlros=ms&ei=EITHREAD&q=esg&yv=3&vet=v1&ved=2ahUKEwj9VED&vedx=1&aep=107&cs=1&sca_esv=81be69c4e42cf301&source=hp&udm=50&stkp=0&async=_fmt:adl,_xsrf:t';
const FOLWR_BAD = 'https://www.google.com/async/folwr?srtst=x&ei=T&q=esg&source=hp';
const SCLIF = { elrc: 'ELRCB64', mstk: 'MSTKB64', xsrf: 'AHP7xsrf:1795905443600', base: 'https://www.gstatic.com/_/mss/search-next/_/ss/k=search-next.aim.mGnqci1v8JM.L.B1.O/am=AIAQ/d=1/rs=RS1', ei: 'EIDX' };
const fld = (t) => t.length.toString(16) + ';' + t;
const ADL_WRITE = '<div data-container-id="9DwLa5Tx">T2BODY</div>';
const ADL_GOOD = fld('write_to_target_document') + fld(ADL_WRITE) + fld('md') + fld('ok');
const ADL_MD_ONLY = fld('md') + fld('ok');
const WANT_URL = 'https://www.google.com/async/folif?srtst=AHP7uf7TEST%3A1795905443600&ei=EITHREAD&yv=3&aep=107&cs=1&sca_esv=81be69c4e42cf301&source=hp&udm=50&stkp=0&csuir=0&elrc=ELRCB64&mstk=MSTKB64&q=ws&ved=2ahUKEwj9VED&async=_fmt:adl,_snbasecss:' + encodeURIComponent(SCLIF.base) + ',_xsrf:' + encodeURIComponent(SCLIF.xsrf);

async function drain() { for (let i = 0; i < 8; i++) await new Promise((r) => setImmediate(r)); }

function fire(el, type, ev) { (el.listeners[type] || []).forEach((f) => f(ev)); }
const enterEv = () => ({ key: 'Enter', altKey: 0, ctrlKey: 0, metaKey: 0, shiftKey: 0, isComposing: false, preventDefault() {} });

async function runMocks() {
  const src = blockSrc(s);
  let ok = true;
  const assert = (name, cond) => { gate('mock:' + name, cond); if (!cond) ok = false; };

  /* A: folif harvest -> scl lane success still works when sclif tokens absent */
  {
    const h = makeHarness({ body: ADL_GOOD });
    vm.runInContext(src, vm.createContext(h.sandbox));
    h.intervals.forEach((fn) => fn());
    await h.sandbox.fetch(FOLIF_URL); await drain();
    assert('A-folif-logged', h.logs.some((l) => l.indexOf('fu-folif') === 0));
    h.taEl.value = 'ws';
    fire(h.taEl, 'input', {});
    assert('A-btn-class-swap', h.sendBtn.className === 'uMMzHc OEueve u7hiGb');
    fire(h.taEl, 'keydown', enterEv());
    await drain();
    assert('A-scl-ok', h.logs.some((l) => l.indexOf('fu-scl ') === 0 && l.indexOf('ok put=1') >= 0));
    assert('A-sclif-missing-logged', h.logs.some((l) => l.indexOf('fu-sclif') === 0 && l.indexOf('missing') >= 0));
    assert('A-no-post', h.posts.length === 0);
    assert('A-injected', h.hostEl.children.length === 1);
    assert('A-no-second-attempt', h.logs.filter((l) => l.indexOf('lane=folif') >= 0 && l.indexOf('fu-scl ') === 0).length === 1 && h.posts.length === 0);
  }

  /* B: no harvest, no tokens -> fresh fallback */
  {
    const h = makeHarness({});
    vm.runInContext(src, vm.createContext(h.sandbox));
    h.intervals.forEach((fn) => fn());
    h.taEl.value = 'ws';
    fire(h.taEl, 'input', {});
    fire(h.taEl, 'keydown', enterEv());
    await drain();
    assert('B-posted', h.posts.length === 1 && h.posts[0].t === 'n' && h.posts[0].u === 'https://www.google.com/search?q=ws&udm=50');
    assert('B-no-scl', !h.logs.some((l) => l.indexOf('fu-scl ') === 0));
    assert('B-no-sclif-attempt', !h.logs.some((l) => l.indexOf('fu-sclif ') === 0 && l.indexOf('lane=folif') >= 0));
  }

  /* C: non-adl body on the scl lane -> parse error -> fallback fresh */
  {
    const h = makeHarness({ body: '<html>err</html>' });
    vm.runInContext(src, vm.createContext(h.sandbox));
    h.intervals.forEach((fn) => fn());
    await h.sandbox.fetch(FOLIF_URL); await drain();
    h.taEl.value = 'ws';
    fire(h.taEl, 'input', {});
    fire(h.taEl, 'keydown', enterEv());
    await drain();
    assert('C-err-logged', h.logs.some((l) => l.indexOf('fu-scl-err') === 0));
    assert('C-posted', h.posts.length === 1 && h.posts[0].u === 'https://www.google.com/search?q=ws&udm=50');
  }

  /* D: network reject on the scl lane -> fallback fresh */
  {
    const h = makeHarness({ fetchMode: 'reject' });
    vm.runInContext(src, vm.createContext(h.sandbox));
    h.intervals.forEach((fn) => fn());
    h.sandbox.fetch(FOLIF_URL).catch(function () {}); await drain();
    h.taEl.value = 'ws';
    fire(h.taEl, 'input', {});
    fire(h.taEl, 'keydown', enterEv());
    await drain();
    assert('D-err-logged', h.logs.some((l) => l.indexOf('fu-scl-err') === 0 && l.indexOf('relay down') >= 0));
    assert('D-posted', h.posts.length === 1 && h.posts[0].u === 'https://www.google.com/search?q=ws&udm=50');
  }

  /* E: adl body with zero write frames on the scl lane -> fallback fresh */
  {
    const h = makeHarness({ body: ADL_MD_ONLY });
    vm.runInContext(src, vm.createContext(h.sandbox));
    h.intervals.forEach((fn) => fn());
    await h.sandbox.fetch(FOLIF_URL); await drain();
    h.taEl.value = 'ws';
    fire(h.taEl, 'input', {});
    fire(h.taEl, 'keydown', enterEv());
    await drain();
    assert('E-zero-writes', h.logs.some((l) => l.indexOf('zero writes') >= 0));
    assert('E-posted', h.posts.length === 1 && h.posts[0].u === 'https://www.google.com/search?q=ws&udm=50');
  }

  /* F: host-first into an EXISTING data-container-id host (scl lane) */
  {
    const h = makeHarness({ body: fld('write_to_target_document') + fld('<div data-container-id="5">T2C</div>'), cidHost: '5' });
    vm.runInContext(src, vm.createContext(h.sandbox));
    h.intervals.forEach((fn) => fn());
    await h.sandbox.fetch(FOLIF_URL); await drain();
    h.taEl.value = 'ws';
    fire(h.taEl, 'input', {});
    fire(h.taEl, 'keydown', enterEv());
    await drain();
    assert('F-host-hit', h.cidMap['5'].children.length === 1);
    assert('F-no-post', h.posts.length === 0);
    assert('F-hosts-count', h.logs.some((l) => l.indexOf('fu-scl-inject put=1 hosts=1') >= 0));
  }

  /* G: adl parser edges through the scl flow */
  {
    const edges = [
      ['badhex', 'zz;abc', 'adl-badhex'],
      ['nosemi', 'abc', 'adl-nosemi'],
      ['odd', fld('md'), 'adl-odd'],
      ['empty', '', 'zero writes'],
    ];
    for (const [name, body, want] of edges) {
      const h = makeHarness({ body });
      vm.runInContext(src, vm.createContext(h.sandbox));
      h.intervals.forEach((fn) => fn());
      await h.sandbox.fetch(FOLIF_URL); await drain();
      h.taEl.value = 'ws';
      fire(h.taEl, 'input', {});
      fire(h.taEl, 'keydown', enterEv());
      await drain();
      assert('G-' + name + '-err', h.logs.some((l) => l.indexOf(want) >= 0));
      assert('G-' + name + '-posted', h.posts.length === 1 && h.posts[0].u === 'https://www.google.com/search?q=ws&udm=50');
    }
    const h2 = makeHarness({ body: ADL_GOOD + '\n' });
    vm.runInContext(src, vm.createContext(h2.sandbox));
    h2.intervals.forEach((fn) => fn());
    await h2.sandbox.fetch(FOLIF_URL); await drain();
    h2.taEl.value = 'ws';
    fire(h2.taEl, 'input', {});
    fire(h2.taEl, 'keydown', enterEv());
    await drain();
    assert('G-trailing-ws-ok', h2.logs.some((l) => l.indexOf('ok put=1') >= 0) && h2.posts.length === 0);
  }

  /* H: folwr harvest + sclif tokens -> composed folif success twice, zero posts */
  {
    const h = makeHarness({ bodies: ['x', ADL_GOOD, ADL_GOOD], sclif: SCLIF });
    vm.runInContext(src, vm.createContext(h.sandbox));
    h.intervals.forEach((fn) => fn());
    await h.sandbox.fetch(FOLWR_URL); await drain();
    assert('H-harvest', h.logs.some((l) => l.indexOf('fu-sclwr-harvest') === 0));
    h.taEl.value = 'ws';
    fire(h.taEl, 'input', {});
    fire(h.taEl, 'keydown', enterEv());
    await drain();
    assert('H-sclif-fired', h.logs.some((l) => l.indexOf('fu-sclif ') === 0 && l.indexOf('lane=folif') >= 0));
    assert('H-url-exact', (h.sandbox.__reqs || [])[1] === WANT_URL);
    assert('H-headers', (h.sandbox.__reqso || [])[1] && (h.sandbox.__reqso || [])[1].headers['x-dos-behavior'] === 'Embed' && (h.sandbox.__reqso || [])[1].headers['x-sg-e'] === '1');
    assert('H-sclif-ok', h.logs.some((l) => l.indexOf('fu-sclif ') === 0 && l.indexOf('ok put=1') >= 0));
    assert('H-no-post', h.posts.length === 0);
    assert('H-ta-cleared', h.taEl.value === '');
    assert('H-injected', h.hostEl.children.length === 1);
    h.taEl.value = 'ws2';
    fire(h.taEl, 'keydown', enterEv());
    await drain();
    assert('H-second-ok', h.logs.filter((l) => l.indexOf('fu-sclif ') === 0 && l.indexOf('ok put=1') >= 0).length === 2);
    assert('H-second-url', (h.sandbox.__reqs || [])[2].indexOf('q=ws2') >= 0);
    assert('H-no-post2', h.posts.length === 0);
  }

  /* I: folwr harvested but DOM tokens missing -> fresh fallback, no sclif fetch */
  {
    const h = makeHarness({});
    vm.runInContext(src, vm.createContext(h.sandbox));
    h.intervals.forEach((fn) => fn());
    await h.sandbox.fetch(FOLWR_URL); await drain();
    h.taEl.value = 'ws';
    fire(h.taEl, 'input', {});
    fire(h.taEl, 'keydown', enterEv());
    await drain();
    assert('I-missing-logged', h.logs.some((l) => l.indexOf('fu-sclif') === 0 && l.indexOf('missing') >= 0));
    assert('I-posted', h.posts.length === 1 && h.posts[0].u === 'https://www.google.com/search?q=ws&udm=50');
    assert('I-no-sclif-fetch', (h.sandbox.__reqs || []).length === 1);
  }

  /* J: sclif fetch reject -> fu-sclif-err + fallback fresh */
  {
    const h = makeHarness({ fetchMode: 'reject', sclif: SCLIF });
    vm.runInContext(src, vm.createContext(h.sandbox));
    h.intervals.forEach((fn) => fn());
    h.sandbox.fetch(FOLWR_URL).catch(function () {}); await drain();
    h.taEl.value = 'ws';
    fire(h.taEl, 'input', {});
    fire(h.taEl, 'keydown', enterEv());
    await drain();
    assert('J-err-logged', h.logs.some((l) => l.indexOf('fu-sclif-err') === 0 && l.indexOf('relay down') >= 0));
    assert('J-posted', h.posts.length === 1 && h.posts[0].u === 'https://www.google.com/search?q=ws&udm=50');
  }

  /* K: sclif non-adl body -> parse error -> fallback fresh */
  {
    const h = makeHarness({ bodies: ['x', '<html>err</html>'], sclif: SCLIF });
    vm.runInContext(src, vm.createContext(h.sandbox));
    h.intervals.forEach((fn) => fn());
    await h.sandbox.fetch(FOLWR_URL); await drain();
    h.taEl.value = 'ws';
    fire(h.taEl, 'input', {});
    fire(h.taEl, 'keydown', enterEv());
    await drain();
    assert('K-err-logged', h.logs.some((l) => l.indexOf('fu-sclif-err') === 0));
    assert('K-posted', h.posts.length === 1 && h.posts[0].u === 'https://www.google.com/search?q=ws&udm=50');
  }

  /* L: sclif zero writes -> fallback fresh */
  {
    const h = makeHarness({ bodies: ['x', ADL_MD_ONLY], sclif: SCLIF });
    vm.runInContext(src, vm.createContext(h.sandbox));
    h.intervals.forEach((fn) => fn());
    await h.sandbox.fetch(FOLWR_URL); await drain();
    h.taEl.value = 'ws';
    fire(h.taEl, 'input', {});
    fire(h.taEl, 'keydown', enterEv());
    await drain();
    assert('L-zero-writes', h.logs.some((l) => l.indexOf('fu-sclif ') === 0 && l.indexOf('zero writes') >= 0));
    assert('L-posted', h.posts.length === 1 && h.posts[0].u === 'https://www.google.com/search?q=ws&udm=50');
  }

  /* M: sclif tokens present -> sclif wins over a harvested folif url */
  {
    const h = makeHarness({ body: ADL_GOOD, sclif: SCLIF });
    vm.runInContext(src, vm.createContext(h.sandbox));
    h.intervals.forEach((fn) => fn());
    await h.sandbox.fetch(FOLWR_URL); await drain();
    await h.sandbox.fetch(FOLIF_URL); await drain();
    h.taEl.value = 'ws';
    fire(h.taEl, 'input', {});
    fire(h.taEl, 'keydown', enterEv());
    await drain();
    assert('M-sclif-precedence', h.logs.some((l) => l.indexOf('fu-sclif ') === 0 && l.indexOf('lane=folif') >= 0));
    assert('M-no-scl-attempt', !h.logs.some((l) => l.indexOf('fu-scl ') === 0));
    assert('M-no-post', h.posts.length === 0);
  }

  /* N: adl parser edges through the sclif flow */
  {
    const edges = [
      ['badhex', 'zz;abc', 'adl-badhex'],
      ['nosemi', 'abc', 'adl-nosemi'],
      ['odd', fld('md'), 'adl-odd'],
      ['empty', '', 'zero writes'],
    ];
    for (const [name, body, want] of edges) {
      const h = makeHarness({ bodies: ['x', body], sclif: SCLIF });
      vm.runInContext(src, vm.createContext(h.sandbox));
      h.intervals.forEach((fn) => fn());
      await h.sandbox.fetch(FOLWR_URL); await drain();
      h.taEl.value = 'ws';
      fire(h.taEl, 'input', {});
      fire(h.taEl, 'keydown', enterEv());
      await drain();
      assert('N-' + name + '-err', h.logs.some((l) => l.indexOf(want) >= 0));
      assert('N-' + name + '-posted', h.posts.length === 1 && h.posts[0].u === 'https://www.google.com/search?q=ws&udm=50');
    }
  }

  /* O: wrong-flavor harvest urls still rejected (r122 conviction kept) */
  {
    const h = makeHarness({});
    vm.runInContext(src, vm.createContext(h.sandbox));
    h.intervals.forEach((fn) => fn());
    await h.sandbox.fetch(FOLIF_BAD); await drain();
    await h.sandbox.fetch(FOLWR_BAD); await drain();
    assert('O-no-folif', !h.logs.some((l) => l.indexOf('fu-folif') === 0));
    assert('O-no-sclwr', !h.logs.some((l) => l.indexOf('fu-sclwr-harvest') === 0));
    h.taEl.value = 'ws';
    fire(h.taEl, 'input', {});
    fire(h.taEl, 'keydown', enterEv());
    await drain();
    assert('O-posted', h.posts.length === 1 && h.posts[0].u === 'https://www.google.com/search?q=ws&udm=50');
    assert('O-no-attempts', !h.logs.some((l) => l.indexOf('fu-scl ') === 0) && !h.logs.some((l) => l.indexOf('fu-sclif ') === 0 && l.indexOf('lane=folif') >= 0));
  }
  return ok;
}

(async () => {
  await runMocks();
  fs.writeFileSync(OUT + '.debug', s);
  if (fails.length) {
    console.log('BUILDER FAIL: ' + fails.length + ' gate(s) failed');
    fails.forEach((f) => console.log('  failed: ' + f));
    process.exit(1);
  }
  fs.writeFileSync(OUT, s);
  console.log('WROTE ' + OUT + ' md5=' + md5(s) + ' bytes=' + Buffer.byteLength(s));
  console.log('ALL GATES GREEN');
})();
