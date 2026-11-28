/* builder122.cjs - r122 SAME-CONVERSATION LANE over r121
 * Base: LobsterBrowse-Lite-r121.html (md5 ba955252ec64179bef7893fe75417235) at /tmp/lb/r121.html
 * Out:  /tmp/lb/r122.html
 * Splices: S1 state vars, S2 ground-truth send button class swap, S3 fuNav dispatcher + fuFresh +
 *          fuAdlFrames + fuSclInject + fuScl (same-conversation lane), S4 folif url harvest,
 *          S5 badge, S6 version, S7 build note.
 * Gates: base pin, anchor uniqueness, splice application, reverse byte-exact, EVERY-BLOCK-PARSE
 *        fail-set parity, token gates, note hygiene, vm decision-table mocks on the shipped block.
 */
const fs = require('fs');
const crypto = require('crypto');
const vm = require('vm');
const BASE = '/tmp/lb/r121.html';
const OUT = '/tmp/lb/r122.html';
const PIN = 'ba955252ec64179bef7893fe75417235';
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

/* ---------- S1: state vars ---------- */
rep('S1-vars',
  "var FU_T0 = Date.now(), fuTicks = 0, fuWired = 0, fuDumps = 0, fuFocusLogged = 0, fuAttrWrites = 0, fuNavDone = 0, fuSawThread = 0, fuClickWired = 0, fuSelfAt = 0;",
  "var FU_T0 = Date.now(), fuTicks = 0, fuWired = 0, fuDumps = 0, fuFocusLogged = 0, fuAttrWrites = 0, fuNavDone = 0, fuSawThread = 0, fuClickWired = 0, fuSelfAt = 0, fuFolifUrl = '', fuSclState = 0, fuBtnCls = '';");

/* ---------- S2: ground-truth send button class swap ---------- */
rep('S2-btnswap',
  "              var want = has ? 'inline-flex' : '';\n              if (sb.style && sb.style.display !== want) { fuSelfAt = Date.now(); sb.style.display = want; fuLog('fu-btn-show', 'display=' + (want || 'cleared')); }",
  "              /* r122: real-chrome DOM ground truth: typing swaps the class group (uMMzHc Z3UdVc IbS5tc wdK4Nc u7hiGb to uMMzHc OEueve u7hiGb) and css shows the button; the inline-flex hack stays only as the non-uMMzHc fallback */\n" +
  "              if (String(sb.className).indexOf('uMMzHc') >= 0) {\n" +
  "                if (has) { if (String(sb.className).indexOf('OEueve') < 0) { if (!fuBtnCls) fuBtnCls = String(sb.className); fuSelfAt = Date.now(); sb.className = 'uMMzHc OEueve u7hiGb'; fuLog('fu-btn-show', 'cls-swap ' + String(sb.className)); } }\n" +
  "                else if (fuBtnCls) { fuSelfAt = Date.now(); sb.className = fuBtnCls; fuBtnCls = ''; fuLog('fu-btn-show', 'cls-restore'); }\n" +
  "              } else {\n" +
  "                var want = has ? 'inline-flex' : '';\n" +
  "                if (sb.style && sb.style.display !== want) { fuSelfAt = Date.now(); sb.style.display = want; fuLog('fu-btn-show', 'display=' + (want || 'cleared')); }\n" +
  "              }");

/* ---------- S3: fuNav dispatcher + same-conversation lane ---------- */
rep('S3-funav',
  "    function fuNav(text) {\n      if (fuNavDone) { fuLog('fu-nav', 'blocked second'); return; }\n      fuNavDone = 1;\n      try { window.__zlLastPrompt = text; } catch (e) {}\n      var u = 'https://www.google.com/search?q=' + encodeURIComponent(text) + '&udm=50';\n      fuLog('fu-nav', 'q=' + String(text).slice(0, 60) + ' len=' + String(text).length + ' lane=post');\n      try { post({ t: 'n', u: u }); } catch (e) { fuLog('fu-nav-err', String((e && e.message) || e).slice(0, 80)); }\n    }",
  "    /* r122: the same-conversation lane. The real-chrome follow-up oracle: the follow-up rides folif as a GET with the prompt in q=, and the runtime source decoded the adl frames (hexlen;payload field pairs, type then data). fuNav tries the same-conversation lane first and falls back to the r119 fresh-search post on any failure. */\n" +
  "    function fuNav(text) {\n" +
  "      if (fuNavDone) { fuLog('fu-nav', 'blocked second'); return; }\n" +
  "      if (fuSclState === 1) { fuLog('fu-nav', 'blocked scl in flight'); return; }\n" +
  "      try { window.__zlLastPrompt = text; } catch (e) {}\n" +
  "      if (fuFolifUrl) { fuScl(text); return; }\n" +
  "      fuFresh(text);\n" +
  "    }\n" +
  "    function fuFresh(text) {\n" +
  "      fuNavDone = 1;\n" +
  "      var u = 'https://www.google.com/search?q=' + encodeURIComponent(text) + '&udm=50';\n" +
  "      fuLog('fu-nav', 'q=' + String(text).slice(0, 60) + ' len=' + String(text).length + ' lane=post');\n" +
  "      try { post({ t: 'n', u: u }); } catch (e) { fuLog('fu-nav-err', String((e && e.message) || e).slice(0, 80)); }\n" +
  "    }\n" +
  "    function fuAdlFrames(tx) {\n" +
  "      var n = tx.length, idx = 0, pair = 0, typ = '', out = [];\n" +
  "      while (idx < n) {\n" +
  "        while (idx < n && (tx[idx] === ' ' || tx[idx] === '\\n' || tx[idx] === '\\r' || tx[idx] === '\\t')) idx++;\n" +
  "        if (idx >= n) break;\n" +
  "        var sc = tx.indexOf(';', idx);\n" +
  "        if (sc < 0) throw new Error('adl-nosemi');\n" +
  "        var ln = parseInt(tx.slice(idx, sc), 16);\n" +
  "        if (!(ln >= 0)) throw new Error('adl-badhex');\n" +
  "        var end = sc + 1 + ln;\n" +
  "        if (end > n) throw new Error('adl-short');\n" +
  "        var fld = tx.slice(sc + 1, end);\n" +
  "        idx = end;\n" +
  "        if (pair === 0) { typ = fld; pair = 1; }\n" +
  "        else { out.push({ t: typ, d: fld }); typ = ''; pair = 0; }\n" +
  "        if (out.length > 20000) throw new Error('adl-flood');\n" +
  "      }\n" +
  "      if (pair !== 0) throw new Error('adl-odd');\n" +
  "      return out;\n" +
  "    }\n" +
  "    function fuSclInject(frames) {\n" +
  "      var put = 0, hosts = 0, host = null;\n" +
  "      try { host = document.querySelector('div.tonYlb') || document.querySelector('div[data-container-id]') || document.querySelector('section.bzXtMb'); } catch (e) {}\n" +
  "      if (!host) { fuLog('fu-scl-inject', 'no host'); return 0; }\n" +
  "      for (var i = 0; i < frames.length; i++) {\n" +
  "        var fr = frames[i];\n" +
  "        if (fr.t !== 'write_to_target_document' || !fr.d || fr.d.length < 8) continue;\n" +
  "        try {\n" +
  "          var dd = new DOMParser().parseFromString('<div id=\"zlx\">' + fr.d + '</div>', 'text/html');\n" +
  "          var root = dd.getElementById('zlx');\n" +
  "          while (root && root.firstChild) {\n" +
  "            var nd = root.firstChild;\n" +
  "            if (nd.nodeType !== 1) { root.removeChild(nd); continue; }\n" +
  "            var tid = (nd.getAttribute && (nd.getAttribute('data-container-id') || nd.getAttribute('data-target-container-id'))) || null;\n" +
  "            var tgt = null;\n" +
  "            if (tid) { try { tgt = document.querySelector('div[data-container-id=\"' + tid + '\"]'); } catch (e2) {} }\n" +
  "            var dest = tgt || host;\n" +
  "            try { dest.appendChild(nd); put++; if (tgt) hosts++; } catch (e3) {}\n" +
  "          }\n" +
  "        } catch (e) {}\n" +
  "      }\n" +
  "      fuLog('fu-scl-inject', 'put=' + put + ' hosts=' + hosts);\n" +
  "      return put;\n" +
  "    }\n" +
  "    function fuScl(text) {\n" +
  "      fuSclState = 1;\n" +
  "      var u = String(fuFolifUrl).replace(/([?&])q=[^&]*/, '$1q=' + encodeURIComponent(text));\n" +
  "      fuLog('fu-scl', 'q=' + String(text).slice(0, 60) + ' len=' + String(text).length + ' lane=folif url=' + u.slice(0, 130));\n" +
  "      try {\n" +
  "        fetch(u, { headers: { 'x-dos-behavior': 'Embed', 'x-sg-e': '1' } }).then(function (r) {\n" +
  "          var ct = '';\n" +
  "          try { ct = String(r.headers.get('content-type') || '').slice(0, 40); } catch (e) {}\n" +
  "          fuLog('fu-scl-res', 'st=' + r.status + ' ct=' + ct);\n" +
  "          return r.text();\n" +
  "        }).then(function (tx) {\n" +
  "          fuLog('fu-scl-body', 'len=' + (tx ? tx.length : 0) + ' head=' + String(tx || '').slice(0, 140).replace(/\\s+/g, ' '));\n" +
  "          var frames = fuAdlFrames(String(tx || ''));\n" +
  "          var types = {}, writes = 0;\n" +
  "          for (var i = 0; i < frames.length; i++) { var k = frames[i].t || 'message'; types[k] = (types[k] || 0) + 1; if (frames[i].t === 'write_to_target_document') writes++; }\n" +
  "          fuLog('fu-scl-frames', 'n=' + frames.length + ' writes=' + writes + ' types=' + JSON.stringify(types).slice(0, 240));\n" +
  "          var put = fuSclInject(frames);\n" +
  "          if (put > 0) { fuNavDone = 1; fuSclState = 2; fuLog('fu-scl', 'ok put=' + put + ' same-conversation done'); }\n" +
  "          else { fuLog('fu-scl', 'zero writes, fallback fresh'); fuFresh(text); }\n" +
  "        }).catch(function (e) {\n" +
  "          fuLog('fu-scl-err', String((e && e.message) || e).slice(0, 140) + ' fallback fresh');\n" +
  "          fuFresh(text);\n" +
  "        });\n" +
  "      } catch (e) {\n" +
  "        fuLog('fu-scl-err', String((e && e.message) || e).slice(0, 140) + ' fallback fresh');\n" +
  "        fuFresh(text);\n" +
  "      }\n" +
  "    }");

/* ---------- S4: folif url harvest in the capture wrapper ---------- */
rep('S4-harvest',
  "              fuCap(u, bd);",
  "              fuCap(u, bd);\n" +
  "              try { if (String(u).indexOf('/async/folif') >= 0) { if (String(u).indexOf('adl') >= 0 || !fuFolifUrl) { if (fuFolifUrl !== String(u)) { fuFolifUrl = String(u); fuLog('fu-folif', String(u).slice(0, 130)); } } } } catch (x) {}");

/* ---------- S5: badge ---------- */
rep('S5-badge', "build rv-r121", "build rv-r122");

/* ---------- S6: version ---------- */
rep('S6-version', "zl-ship104", "zl-ship105");

/* ---------- S7: build note ---------- */
const NOTE = "r122 (SAME-CONVERSATION LANE: the real-chrome capture round delivered the follow-up oracle: the follow-up rides folif as a GET with the prompt in the q= param, same shape as the boot folif (srtst, ei, yv=3, aep=107, cs=1, sca_esv, source=hp, udm=50, stkp, csuir, elrc, fresh mstk per request, ved, async=_fmt:adl,_snbasecss,_xsrf, headers x-dos-behavior Embed and x-sg-e 1, no body), and the 2.4MB search-next.aim runtime source from gstatic decoded the adl wire format: frames are hexlen-prefixed field pairs (hex length, semicolon, exactly that many chars), first field the type (write_to_target_document, placeholder, delegate_placeholder, md, message), second the data, and the real-chrome DOM ground truth retired three false oracles (window.sn only _setImageSrc is normal, fgq4ud never applied is normal, the 118px dead scroll is google own design) and captured the send button enable template (idle uMMzHc Z3UdVc IbS5tc wdK4Nc u7hiGb hidden disabled, typed uMMzHc OEueve u7hiGb flex); r122 ships: (1) the capture lane stores the page own folif url (fu-folif, adl-shaped preferred), (2) the follow-up assist tries the same-conversation lane first: swap q= with the prompt, refetch through the relay with the oracle headers, parse the adl hexlen frames, inject the write_to_target_document payloads host-first (data-container-id match first, tonYlb thread host fallback), (3) any failure (no captured url, non-adl body, zero writes, network error) falls back to the proven fresh-search navigation, and the vessel-side folif body is still uncaptured so the field run stays the oracle for the parser, (4) the send button enable does the ground-truth class swap (uMMzHc OEueve u7hiGb, clear disabled, css shows it) with the inline-flex hack only as the non-uMMzHc fallback; new witnesses: fu-folif (captured url), fu-scl (attempt and outcome), fu-scl-res (status and type), fu-scl-body (length and head), fu-scl-frames (frame type counts), fu-scl-inject (placed nodes), fu-scl-err (reason and fallback), and fu-cap-res also captures our own same-conversation response; next export read fu-scl first, then fu-err, then fu-cap-res, then the fu lines as before)";
{
  const a = s.indexOf("+ Q + 'r121 (RESPONSE LANE");
  gate('note-anchor-found', a >= 0);
  if (a >= 0) {
    const b = s.indexOf(")' + Q + NL;", a);
    gate('note-end-found', b > a);
    const oldNote = s.slice(a, b + 1);
    s = s.slice(0, a) + "+ Q + '" + NOTE + "'" + s.slice(b + 2);
    applied.push(['S7-note', '', '']);
  }
}

/* ---------- static gates ---------- */
gate('splices-applied-7', applied.length === 7);

/* reverse byte-exact */
{
  let r = s;
  for (let i = applied.length - 1; i >= 0; i--) {
    const [name, oldStr, newStr] = applied[i];
    if (name === 'S7-note') continue;
    const n = r.split(newStr).length - 1;
    if (n !== 1) { gate('reverse-anchor:' + name, false); continue; }
    r = r.replace(newStr, oldStr);
  }
  {
    const a = r.indexOf("+ Q + 'r122 (");
    const b = r.indexOf(")' + Q + NL;", a);
    const oldA = base.indexOf("+ Q + 'r121 (RESPONSE LANE");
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
  gate('tok-rv-r122', cnt('rv-r122') === 1);
  gate('tok-ship105', cnt('zl-ship105') === 1);
  gate('tok-fuAdlFrames', cnt('function fuAdlFrames') === 1);
  gate('tok-fuSclInject', cnt('function fuSclInject') === 1);
  gate('tok-fuScl', cnt('function fuScl(') === 1);
  gate('tok-fuFresh', cnt('function fuFresh') === 1 && cnt('fuFresh(text)') === 5);
  gate('tok-oeueve', cnt('uMMzHc OEueve u7hiGb') >= 2);
  gate('tok-folif-harvest', cnt('fu-folif') >= 1);
  gate('tok-inline-flex-fallback', cnt("var want = has ? 'inline-flex' : '';") === 1);
  gate('tok-old-r121-gone', cnt('zl-ship104') === 0 && cnt('build rv-r121') === 0);
}

/* note hygiene */
{
  const a = s.indexOf("+ Q + 'r122 (");
  const b = s.indexOf(")' + Q + NL;", a);
  const note = s.slice(a + 7, b);
  gate('note-no-doublequote', note.indexOf('"') < 0);
  gate('note-no-backtick', note.indexOf('`') < 0);
  gate('note-no-apostrophe', note.indexOf("'") < 0);
  gate('note-no-closetag', note.indexOf('</') < 0);
  gate('note-single-line', note.indexOf('\n') < 0);
}
fs.writeFileSync(OUT + '.debug', s);

/* ---------- vm decision-table mocks on the exact shipped block ---------- */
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
    fetch: (u, o) => cfg.fetchMode === 'reject' ? Promise.reject(new Error('relay down')) : Promise.resolve(res(cfg.body !== undefined ? cfg.body : 'boot-ok')),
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
        if (sel === 'textarea') return taEl;
        if (sel === 'div.tonYlb') return hostEl;
        const m = /^div\[data-container-id="([^"]*)"\]$/.exec(sel);
        if (m && cidMap[m[1]]) return cidMap[m[1]];
        return null;
      },
      querySelectorAll(sel) {
        if (sel === 'textarea') return [taEl];
        if (sel === 'button,[role=button]') return [sendBtn];
        return [];
      },
      documentElement: makeEl('html'),
      body: makeEl('body'),
      addEventListener() {},
    },
  };
  sandbox.window = sandbox;
  return { sandbox, logs, posts, intervals, threadEl, taEl, sendBtn, hostEl, cidMap };
}

const FOLIF_URL = 'https://www.google.com/async/folif?srtst=x&ei=E&yv=3&cs=1&source=hp&udm=50&q=1-1&async=_fmt:adl,_snbasecss:https://s,_xsrf:tok';
const fld = (t) => t.length.toString(16) + ';' + t;
const ADL_WRITE = '<div data-container-id="9DwLa5Tx">T2BODY</div>';
const ADL_GOOD = fld('write_to_target_document') + fld(ADL_WRITE) + fld('md') + fld('ok');
const ADL_MD_ONLY = fld('md') + fld('ok');

async function drain() { for (let i = 0; i < 8; i++) await new Promise((r) => setImmediate(r)); }

function fire(el, type, ev) { (el.listeners[type] || []).forEach((f) => f(ev)); }
const enterEv = () => ({ key: 'Enter', altKey: 0, ctrlKey: 0, metaKey: 0, shiftKey: 0, isComposing: false, preventDefault() {} });

async function runMocks() {
  const src = blockSrc(s);
  let ok = true;
  const assert = (name, cond) => { gate('mock:' + name, cond); if (!cond) ok = false; };

  /* A: harvest -> class swap -> Enter -> same-conversation success, no post */
  {
    const h = makeHarness({ body: ADL_GOOD });
    vm.runInContext(src, vm.createContext(h.sandbox));
    h.intervals.forEach((fn) => fn());
    await h.sandbox.fetch(FOLIF_URL); await drain();
    assert('A-folif-logged', h.logs.some((l) => l.indexOf('fu-folif') === 0));
    assert('A-cap-logged', h.logs.some((l) => l.indexOf('fu-cap ') === 0 && l.indexOf('folif') >= 0));
    h.taEl.value = 'ws';
    fire(h.taEl, 'input', {});
    assert('A-btn-class-swap', h.sendBtn.className === 'uMMzHc OEueve u7hiGb');
    assert('A-btn-enabled', h.sendBtn.disabled === false);
    assert('A-btn-no-style-hack', h.sendBtn.style.display === undefined);
    fire(h.taEl, 'keydown', enterEv());
    await drain();
    assert('A-scl-ok', h.logs.some((l) => l.indexOf('fu-scl ') === 0 && l.indexOf('ok put=1') >= 0));
    assert('A-no-post', h.posts.length === 0);
    assert('A-injected', h.hostEl.children.length === 1);
    assert('A-lastprompt', h.sandbox.__zlLastPrompt === 'ws');
    fire(h.taEl, 'keydown', enterEv());
    assert('A-no-second-attempt', h.logs.filter((l) => l.indexOf('lane=folif') >= 0).length === 1 && h.posts.length === 0);
    h.taEl.value = '';
    fire(h.taEl, 'input', {});
    assert('A-class-restore', h.sendBtn.className === 'uMMzHc Z3UdVc IbS5tc wdK4Nc u7hiGb');
    assert('A-redisable', h.sendBtn.disabled === true);
  }

  /* B: no harvest -> fresh-search fallback with exact message */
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
  }

  /* C: non-adl body -> parse error -> fallback fresh */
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

  /* D: network reject -> fallback fresh */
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

  /* E: adl body with zero write frames -> zero writes -> fallback fresh */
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

  /* F: host-first: payload targets an EXISTING data-container-id host */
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

  /* G: adl parser edge cases through the scl flow */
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
