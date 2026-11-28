/* builder123.cjs - r123 FIELD VERDICT + SAME-CONVERSATION V2 + TOOLBAR GLOBE + FOOTER COPY over r122
 * Base: LobsterBrowse-Lite-r122.html (md5 512ee03b2c1f41776ed3e7c7cd830234) at /tmp/lb/r122.html
 * Out:  /tmp/lb/r123.html
 * Splices: S1 state var, S2 gated folif harvest + folwr harvest, S3 fuNav dispatcher + fuSclwr
 *          (doc-write lane, 40..40000 gate, adl fallback, ta clear), S4 keydown call, S5 click call,
 *          S6 fuClickWire ITIRGe textarea, S7 dw-spon witness, S8 footer copy/share IIM,
 *          S9 TOOLBAR_GLOBE var, S10 toolbarSyncFavicon placeholder globe, S11 badge, S12 version,
 *          S13 build note.
 * Gates: base pin, anchor uniqueness, splice application, reverse byte-exact, EVERY-BLOCK-PARSE
 *        fail-set parity, token gates, note hygiene, vm decision-table mocks on the shipped fuLane block.
 */
const fs = require('fs');
const crypto = require('crypto');
const vm = require('vm');
const BASE = '/tmp/lb/r122.html';
const OUT = '/tmp/lb/r123.html';
const PIN = '512ee03b2c1f41776ed3e7c7cd830234';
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

/* ---------- S1: state var ---------- */
rep('S1-vars',
  "fuSelfAt = 0, fuFolifUrl = '', fuSclState = 0, fuBtnCls = '';",
  "fuSelfAt = 0, fuFolifUrl = '', fuSclState = 0, fuBtnCls = '', fuSclwrUrl = '';");

/* ---------- S2: gated folif harvest + folwr harvest in the capture wrapper ---------- */
rep('S2-harvest',
  "try { if (String(u).indexOf('/async/folif') >= 0) { if (String(u).indexOf('adl') >= 0 || !fuFolifUrl) { if (fuFolifUrl !== String(u)) { fuFolifUrl = String(u); fuLog('fu-folif', String(u).slice(0, 130)); } } } } catch (x) {}",
  "try { var su = String(u); if (su.indexOf('/async/folif') >= 0 && su.match(/[?&]q=/) && (su.indexOf('_fmt:adl') >= 0 || su.indexOf('_fmt%3Aadl') >= 0)) { if (fuFolifUrl !== su) { fuFolifUrl = su; fuLog('fu-folif', su.slice(0, 130)); } } } catch (x) {}\n" +
  "              try { var su2 = String(u); if (!fuSclState && su2.indexOf('/async/folwr') >= 0 && su2.match(/[?&]q=/) && su2.indexOf('srtst=') >= 0 && su2.indexOf('udm=50') >= 0) { if (fuSclwrUrl !== su2) { fuSclwrUrl = su2; try { window.__zlSclwrUrl = su2; } catch (x2) {} fuLog('fu-sclwr-harvest', su2.slice(0, 130)); } } } catch (x) {}");

/* ---------- S3: fuNav dispatcher + fuSclwr (same-conversation v2) ---------- */
rep('S3-funav',
`    function fuNav(text) {
      if (fuNavDone) { fuLog('fu-nav', 'blocked second'); return; }
      if (fuSclState === 1) { fuLog('fu-nav', 'blocked scl in flight'); return; }
      try { window.__zlLastPrompt = text; } catch (e) {}
      if (fuFolifUrl) { fuScl(text); return; }
      fuFresh(text);
    }`,
`    /* r123: same-conversation v2. The r122 export convicted the folif harvest: the vessel webhp boots the ulrc-gro-_basejs greeting folif (no q=, binary octet-stream body that google own client jserrors Nh on), so the scl lane could never work from that harvest. The export also captured the vessel thread page composing its own folwr GET (q=, srtst, garc, mlro, mlros, xsrf, _fmt:adl, thread ei, udm=50) whose 296KB response is readable html, so the follow-up now replays THAT folwr with the prompt swapped into q= and feeds the response to the proven doc-write host-first lane. A turn chunk is html between 40 and 40000 bytes; adl-framed bodies go through the hexlen parser and the container injector; anything else falls back to the fresh-search post. */
    function fuNav(text, ta) {
      if (fuNavDone) { fuLog('fu-nav', 'blocked second'); return; }
      if (fuSclState === 1) { fuLog('fu-nav', 'blocked scl in flight'); return; }
      try { window.__zlLastPrompt = text; } catch (e) {}
      if (fuSclwrUrl) { fuSclwr(text, ta); return; }
      if (fuFolifUrl) { fuScl(text); return; }
      fuFresh(text);
    }
    function fuSclwr(text, ta) {
      fuSclState = 1;
      var u = String(fuSclwrUrl).replace(/([?&])q=[^&]*/, '$1q=' + encodeURIComponent(text));
      fuLog('fu-sclwr', 'q=' + String(text).slice(0, 60) + ' len=' + String(text).length + ' lane=folwr url=' + u.slice(0, 130));
      try {
        fetch(u, { headers: { 'x-dos-behavior': 'Embed', 'x-sg-e': '1' } }).then(function (r) {
          var ct = '';
          try { ct = String(r.headers.get('content-type') || '').slice(0, 40); } catch (e) {}
          fuLog('fu-sclwr-res', 'st=' + r.status + ' ct=' + ct);
          return r.text();
        }).then(function (tx) {
          var len = (tx || '').length;
          fuLog('fu-sclwr-body', 'len=' + len + ' head=' + String(tx || '').slice(0, 140).replace(/\\s+/g, ' '));
          var t0 = String(tx || '').replace(/^\\s+/, '');
          if (t0.indexOf('<') === 0 && len >= 40 && len <= 40000) {
            try { document.write(tx); } catch (eW) {
              fuLog('fu-sclwr-err', 'write ' + String((eW && eW.message) || eW).slice(0, 80) + ' fallback fresh');
              fuFresh(text); return;
            }
            fuSclState = 0;
            fuLog('fu-sclwr', 'ok doc-written len=' + len + ' same-conversation continues');
            try { if (ta && ta.value) { ta.value = ''; if (typeof Event === 'function') ta.dispatchEvent(new Event('input')); } } catch (eC) {}
            try { window.scrollTo(0, 1000000000); var sc = document.querySelector('div[role=main]'); if (sc && sc.scrollTo) sc.scrollTo(0, 1000000000); } catch (eS) {}
            return;
          }
          if (t0.indexOf('<') !== 0) {
            try {
              var frames = fuAdlFrames(String(tx || ''));
              var types = {}, writes = 0;
              for (var i = 0; i < frames.length; i++) { var k = frames[i].t || 'message'; types[k] = (types[k] || 0) + 1; if (frames[i].t === 'write_to_target_document') writes++; }
              fuLog('fu-sclwr-frames', 'n=' + frames.length + ' writes=' + writes + ' types=' + JSON.stringify(types).slice(0, 240));
              var put = fuSclInject(frames);
              if (put > 0) {
                fuSclState = 0;
                fuLog('fu-sclwr', 'ok put=' + put + ' same-conversation continues');
                try { if (ta && ta.value) { ta.value = ''; if (typeof Event === 'function') ta.dispatchEvent(new Event('input')); } } catch (eC2) {}
                try { window.scrollTo(0, 1000000000); var sc2 = document.querySelector('div[role=main]'); if (sc2 && sc2.scrollTo) sc2.scrollTo(0, 1000000000); } catch (eS2) {}
                return;
              }
              fuLog('fu-sclwr', 'zero writes, fallback fresh');
            } catch (eF) {
              fuLog('fu-sclwr-err', String((eF && eF.message) || eF).slice(0, 140) + ' fallback fresh');
            }
            fuFresh(text); return;
          }
          fuLog('fu-sclwr', 'not a turn chunk (len gate), fallback fresh');
          fuFresh(text);
        }).catch(function (e) {
          fuLog('fu-sclwr-err', String((e && e.message) || e).slice(0, 140) + ' fallback fresh');
          fuFresh(text);
        });
      } catch (e) {
        fuLog('fu-sclwr-err', String((e && e.message) || e).slice(0, 140) + ' fallback fresh');
        fuFresh(text);
      }
    }`);

/* ---------- S4: keydown call site passes ta ---------- */
rep('S4-keydown-call',
  "if (ta.isConnected && !fuNavDone && ta.value && ta.value.trim()) fuNav(ta.value);",
  "if (ta.isConnected && !fuNavDone && ta.value && ta.value.trim()) fuNav(ta.value, ta);");

/* ---------- S5: click call site passes ta ---------- */
rep('S5-click-call',
  "if (ta.isConnected && !fuNavDone) fuNav(ta.value);",
  "if (ta.isConnected && !fuNavDone) fuNav(ta.value, ta);");

/* ---------- S6: fuClickWire prefers the composer textarea ---------- */
rep('S6-clickta',
  "var ta = document.querySelector('textarea');",
  "var ta = document.querySelector('textarea.ITIRGe') || document.querySelector('textarea');");

/* ---------- S7: dw-spon witness after the doc-write card watch ---------- */
rep('S7-dwspon',
  "try { var __ci = html.indexOf('fgq4ud'); if (__ci >= 0 && __dwCardN < 6) { __dwCardN++; flog('doc-write-card', 'chunk len=' + html.length + ' at=' + __ci + ' :: ' + html.slice(Math.max(0, __ci - 80), __ci + 120)); } } catch (x) {}",
  "try { var __ci = html.indexOf('fgq4ud'); if (__ci >= 0 && __dwCardN < 6) { __dwCardN++; flog('doc-write-card', 'chunk len=' + html.length + ' at=' + __ci + ' :: ' + html.slice(Math.max(0, __ci - 80), __ci + 120)); } } catch (x) {}\n" +
  "    try { var __si = html.indexOf('Z2KOX'); if (__si >= 0 && (window.__dwSponN || 0) < 6) { window.__dwSponN = (window.__dwSponN || 0) + 1; try { flog('dw-spon', 'chunk len=' + html.length + ' at=' + __si + ' top=' + ((__dwOpenEls && __dwOpenEls.length) ? __dwChain(__dwOpenEls[__dwOpenEls.length - 1]).slice(0, 110) : 'none') + ' cur=' + ((__dwCur && __dwCur.isConnected) ? __dwName(__dwCur) : 'none') + ' :: ' + html.slice(Math.max(0, __si - 160), __si + 60).replace(/\\s+/g, ' ')); } catch (x3) { try { flog('dw-spon', 'chunk len=' + html.length + ' at=' + __si + ' :: ' + html.slice(Math.max(0, __si - 160), __si + 60).replace(/\\s+/g, ' ')); } catch (x4) {} } } } catch (x) {}");

/* ---------- S8: footer copy/share IIM ---------- */
rep('S8-footer',
  "})();\n\n  /* tab title sync",
`})();

  /* r123: AI footer shims. Wiz hydration is dead in the vessel so the footer buttons (copy, share, thumbs) never bind. Copy and share are honored vessel-side: copy puts the answer turn text on the clipboard, share copies the conversation url rebuilt from the captured folwr q=. The thumbs stay inert until a captured oracle shows the real feedback request. */
  (function () {
    var fuFw = 0;
    function fuToast(msg) { try { var d = document.createElement('div'); d.textContent = msg; d.setAttribute('style', 'position:fixed;left:50%;bottom:84px;transform:translateX(-50%);background:#202124;color:#e8eaed;padding:8px 14px;border-radius:10px;z-index:2147483000;font:13px system-ui;box-shadow:0 2px 8px rgba(0,0,0,0.4);'); document.body.appendChild(d); setTimeout(function () { try { d.remove(); } catch (e) {} }, 1600); } catch (e) {} }
    function fuClip(txt, msg) {
      try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(String(txt)).then(function () { fuToast(msg); }, function () {}); return; } } catch (e) {}
      try { var ta = document.createElement('textarea'); ta.value = String(txt); ta.setAttribute('style', 'position:fixed;left:-9999px;opacity:0;'); document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); fuToast(msg); } catch (e2) {} ta.remove(); } catch (e) {}
    }
    function fuTurnText(btn) { try { var t = (btn.closest ? (btn.closest('div[data-container-id]') || btn.closest('section.bzXtMb')) : null); if (!t) return ''; return String(t.innerText || t.textContent || '').trim(); } catch (e) { return ''; } }
    function fuShareUrl() {
      try {
        var q = '', m = String(window.__zlSclwrUrl || '').match(/[?&]q=([^&]*)/);
        if (m) q = decodeURIComponent(m[1]);
        if (!q) q = String(window.__zlLastPrompt || '');
        if (!q) return String(location.href || '');
        return 'https://www.google.com/search?q=' + encodeURIComponent(q) + '&udm=50';
      } catch (e) { return String(location.href || ''); }
    }
    function fuWireFooter() {
      if (fuFw) return;
      var btns = null;
      try { btns = document.querySelectorAll('button[aria-label], [role=button][aria-label]'); } catch (e) { return; }
      var found = 0;
      for (var i = 0; i < btns.length; i++) {
        (function (b) {
          var al = '';
          try { al = String(b.getAttribute('aria-label') || '').toLowerCase(); } catch (e) { return; }
          var isCopy = (al === 'copy' || al === 'kopier' || al.indexOf('kopier teksten') === 0 || al.indexOf('copy text') === 0);
          var isShare = (al === 'del' || al === 'share');
          if (!isCopy && !isShare) return;
          found++;
          try { b.addEventListener('click', function (ev) {
            try { ev.stopPropagation(); } catch (e) {}
            try { flog('fu-footer', al + ' clicked'); } catch (e) {}
            if (isCopy) { var tx = fuTurnText(b); fuClip(tx || String(window.__zlLastPrompt || ''), tx ? 'Copied' : 'Nothing to copy'); }
            else { fuClip(fuShareUrl(), 'Link copied'); }
          }); } catch (e) {}
        })(btns[i]);
      }
      if (found) fuFw = 1;
    }
    setInterval(fuWireFooter, 2000);
  })();

  /* tab title sync`);

/* ---------- S9: TOOLBAR_GLOBE var ---------- */
rep('S9-globevar',
  "var DEFAULT_FAV = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\"><circle cx=\"8\" cy=\"8\" r=\"7\" fill=\"#334b40\"/><path d=\"M2 8h12M8 2c-2.5 2-2.5 10 0 12M8 2c2.5 2 2.5 10 0 12\" stroke=\"#c4c7cc\" fill=\"none\"/></svg>');",
  "var DEFAULT_FAV = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\"><circle cx=\"8\" cy=\"8\" r=\"7\" fill=\"#334b40\"/><path d=\"M2 8h12M8 2c-2.5 2-2.5 10 0 12M8 2c2.5 2 2.5 10 0 12\" stroke=\"#c4c7cc\" fill=\"none\"/></svg>');\n" +
  "  var TOOLBAR_GLOBE = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\"><circle cx=\"8\" cy=\"8\" r=\"7\" fill=\"#eceef0\"/><path d=\"M2 8h12M8 2c-2.5 2-2.5 10 0 12M8 2c2.5 2 2.5 10 0 12\" stroke=\"#5f6368\" stroke-width=\"1.4\" fill=\"none\"/></svg>');");

/* ---------- S10: toolbarSyncFavicon placeholder globe ---------- */
rep('S10-favline',
  "var fav = t && t.fav ? t.fav : DEFAULT_FAV;\n    if (img.getAttribute('src') !== fav) img.src = fav;",
  "var fav = t && t.fav ? t.fav : DEFAULT_FAV;\n" +
  "    /* r123: placeholder globe. The DEFAULT_FAV globe is dark green inside the white filled badge, which reads as a confusing icon svg while loading; with no real favicon yet the button drops the filled circle (variant standard) and shows a clear light globe until the site favicon overtakes. */\n" +
  "    var ph = fav === DEFAULT_FAV;\n" +
  "    try { button.classList.toggle('fav-placeholder', ph); if (button.setAttribute) button.setAttribute('variant', ph ? 'standard' : 'filled'); } catch (eG) {}\n" +
  "    if (ph) fav = TOOLBAR_GLOBE;\n" +
  "    if (img.getAttribute('src') !== fav) img.src = fav;");

/* ---------- S11: badge ---------- */
rep('S11-badge', "build rv-r122", "build rv-r123");

/* ---------- S12: version ---------- */
rep('S12-version', "zl-ship105", "zl-ship106");

/* ---------- S13: build note ---------- */
const NOTE = "r123 (FIELD VERDICT + SAME-CONVERSATION V2 + TOOLBAR GLOBE + FOOTER COPY: the r122 export convicted the folif harvest: the vessel webhp boots the ulrc-gro-_basejs greeting-panel folif with no q= param and a binary octet-stream body that google own client jserrors Nh on, so the scl lane could never work from that harvest, and the export also proved the engine transport decompresses fine (the 2.4MB xjs and the 296KB folwr both arrive readable), so the binary body is google own payload for that flavor; meanwhile the vessel thread page itself composes a boot folwr GET with q=, srtst, garc, mlro, mlros, xsrf, _fmt:adl, thread ei and udm=50 whose 296KB response is readable html, so r123 replays THAT captured folwr with the follow-up prompt swapped into q= and feeds the response to the proven doc-write host-first lane (a turn chunk is html between 40 and 40000 bytes, anything else falls back to the fresh-search post, adl-framed bodies go through the hexlen parser and the container injector, zero-navigation success keeps the conversation, clears the composer, restores the send button and allows the next follow-up), the folif harvest is now gated to adl-shaped urls only, and the follow-up composer textarea is now found by its real class instead of the first textarea on the page; the toolbar placeholder is now a real globe: the favicon button drops its filled circle and shows a clear globe glyph while loading until the site favicon overtakes; the AI footer copy and share buttons get vessel-side click shims (clipboard copy of the turn text and the conversation url) since wiz hydration is dead, the thumbs stay inert until a captured oracle shows the real feedback request; new witnesses: fu-sclwr-harvest, fu-sclwr, fu-sclwr-res, fu-sclwr-body, fu-sclwr-frames, fu-sclwr-err, fu-footer, dw-spon (sponsored fragment placement in the doc-write lane, read it to pin the intended ad slot); next export read fu-sclwr first, then fu-sclwr-body, then dw-spon, then the fu lines as before)";
{
  const a = s.indexOf("+ Q + 'r122 (");
  gate('note-anchor-found', a >= 0);
  if (a >= 0) {
    const b = s.indexOf(")' + Q + NL;", a);
    gate('note-end-found', b > a);
    s = s.slice(0, a) + "+ Q + '" + NOTE + "'" + s.slice(b + 2);
    applied.push(['S13-note', '', '']);
  }
}

/* ---------- static gates ---------- */
gate('splices-applied-13', applied.length === 13);

/* reverse byte-exact */
{
  let r = s;
  for (let i = applied.length - 1; i >= 0; i--) {
    const [name, oldStr, newStr] = applied[i];
    if (name === 'S13-note') continue;
    const n = r.split(newStr).length - 1;
    if (n !== 1) { gate('reverse-anchor:' + name, false); continue; }
    r = r.replace(newStr, oldStr);
  }
  {
    const a = r.indexOf("+ Q + 'r123 (");
    const b = r.indexOf(")' + Q + NL;", a);
    const oldA = base.indexOf("+ Q + 'r122 (");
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
  gate('tok-rv-r123', cnt('rv-r123') === 1);
  gate('tok-rv-r122-gone', cnt('rv-r122') === 0);
  gate('tok-ship106', cnt('zl-ship106') === 1);
  gate('tok-ship105-gone', cnt('zl-ship105') === 0);
  gate('tok-fuSclwr', cnt('function fuSclwr') === 1);
  gate('tok-fuFresh10', cnt('fuFresh(text)') === 10);
  gate('tok-fuNav-sites', cnt('fuNav(ta.value, ta)') === 2);
  gate('tok-sclwr-harvest', cnt('fu-sclwr-harvest') >= 2);
  gate('tok-dwspon', cnt('dw-spon') >= 3);
  gate('tok-footer', cnt('fu-footer') >= 2);
  gate('tok-globe', cnt('TOOLBAR_GLOBE') === 2);
  gate('tok-itirge', cnt('textarea.ITIRGe') === 1);
  gate('tok-funav-one', cnt('function fuNav(') === 1);
  gate('tok-inline-flex-fallback', cnt("var want = has ? 'inline-flex' : '';") === 1);
  gate('tok-oeueve', cnt('uMMzHc OEueve u7hiGb') >= 2);
}
/* note hygiene */
{
  const a = s.indexOf("+ Q + 'r123 (");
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
      write: function (h) { (sandbox.__writes = sandbox.__writes || []).push(String(h)); },
      querySelector(sel) {
        if (sel === '[data-session-thread-id]') return threadEl;
        if (sel === 'textarea' || sel === 'textarea.ITIRGe') return taEl;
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
const FOLIF_BAD = 'https://www.google.com/async/folif?xsrf=t&async=_basejs:pp';
const FOLWR_URL = 'https://www.google.com/async/folwr?srtst=x&garc=g&ei=TID&q=esg&yv=3&vet=1&aep=107&cs=1&sca_esv=s&source=hp&udm=50&stkp=0&async=_fmt:adl,_xsrf:t';
const FOLWR_BAD = 'https://www.google.com/async/folwr?srtst=x&ei=T&q=esg&source=hp';
const fld = (t) => t.length.toString(16) + ';' + t;
const ADL_WRITE = '<div data-container-id="9DwLa5Tx">T2BODY</div>';
const ADL_GOOD = fld('write_to_target_document') + fld(ADL_WRITE) + fld('md') + fld('ok');
const ADL_MD_ONLY = fld('md') + fld('ok');
const TURN1 = '<div class="a"><b>ws answer</b> plus enough text to clear the forty byte turn gate</div>';
const TURN2 = '<div class="a"><b>ws2 answer</b> plus enough text to clear the forty byte turn gate</div>';

async function drain() { for (let i = 0; i < 8; i++) await new Promise((r) => setImmediate(r)); }

function fire(el, type, ev) { (el.listeners[type] || []).forEach((f) => f(ev)); }
const enterEv = () => ({ key: 'Enter', altKey: 0, ctrlKey: 0, metaKey: 0, shiftKey: 0, isComposing: false, preventDefault() {} });

async function runMocks() {
  const src = blockSrc(s);
  let ok = true;
  const assert = (name, cond) => { gate('mock:' + name, cond); if (!cond) ok = false; };

  /* A: folif harvest -> class swap -> Enter -> folif-lane scl success, no post */
  {
    const h = makeHarness({ body: ADL_GOOD });
    vm.runInContext(src, vm.createContext(h.sandbox));
    h.intervals.forEach((fn) => fn());
    await h.sandbox.fetch(FOLIF_URL); await drain();
    assert('A-folif-logged', h.logs.some((l) => l.indexOf('fu-folif') === 0));
    assert('A-cap-logged', h.logs.some((l) => l.indexOf('fu-cap ') === 0 && l.indexOf('folif') >= 0));
    assert('A-no-sclwr-harvest', !h.logs.some((l) => l.indexOf('fu-sclwr-harvest') === 0));
    h.taEl.value = 'ws';
    fire(h.taEl, 'input', {});
    assert('A-btn-class-swap', h.sendBtn.className === 'uMMzHc OEueve u7hiGb');
    assert('A-btn-enabled', h.sendBtn.disabled === false);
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
    assert('B-no-sclwr', !h.logs.some((l) => l.indexOf('fu-sclwr ') === 0));
  }

  /* C: non-adl body -> parse error -> fallback fresh (folif lane) */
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

  /* D: network reject -> fallback fresh (folif lane) */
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

  /* E: adl body with zero write frames -> fallback fresh (folif lane) */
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

  /* F: host-first: payload targets an EXISTING data-container-id host (folif lane) */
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

  /* G: adl parser edge cases through the scl flow (folif lane) */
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

  /* H: folwr harvest -> sclwr doc-write success twice, zero posts, ta cleared, q swapped */
  {
    const h = makeHarness({ bodies: ['x', TURN1, TURN2] });
    vm.runInContext(src, vm.createContext(h.sandbox));
    h.intervals.forEach((fn) => fn());
    await h.sandbox.fetch(FOLWR_URL); await drain();
    assert('H-sclwr-harvest', h.logs.some((l) => l.indexOf('fu-sclwr-harvest') === 0));
    assert('H-sclwr-url-export', h.sandbox.__zlSclwrUrl === FOLWR_URL);
    h.taEl.value = 'ws';
    fire(h.taEl, 'input', {});
    fire(h.taEl, 'keydown', enterEv());
    await drain();
    assert('H-sclwr-ok', h.logs.some((l) => l.indexOf('fu-sclwr ') === 0 && l.indexOf('ok doc-written') >= 0));
    assert('H-wrote', (h.sandbox.__writes || []).length === 1 && h.sandbox.__writes[0].indexOf('ws answer') >= 0);
    assert('H-no-post', h.posts.length === 0);
    assert('H-ta-cleared', h.taEl.value === '');
    assert('H-q-swapped', (h.sandbox.__reqs || [])[1].indexOf('q=ws') >= 0 && (h.sandbox.__reqs || [])[1].indexOf('srtst=x') >= 0);
    assert('H-one-harvest', h.logs.filter((l) => l.indexOf('fu-sclwr-harvest') === 0).length === 1);
    h.taEl.value = 'ws2';
    fire(h.taEl, 'keydown', enterEv());
    await drain();
    assert('H-second-ok', h.logs.filter((l) => l.indexOf('ok doc-written') >= 0).length === 2);
    assert('H-second-wrote', (h.sandbox.__writes || []).length === 2 && h.sandbox.__writes[1].indexOf('ws2 answer') >= 0);
    assert('H-no-post2', h.posts.length === 0);
    assert('H-still-one-harvest', h.logs.filter((l) => l.indexOf('fu-sclwr-harvest') === 0).length === 1);
  }

  /* I: oversized body (reboot-shaped) -> len gate -> fallback fresh */
  {
    const big = '<div>' + 'x'.repeat(40001) + '</div>';
    const h = makeHarness({ bodies: ['x', big] });
    vm.runInContext(src, vm.createContext(h.sandbox));
    h.intervals.forEach((fn) => fn());
    await h.sandbox.fetch(FOLWR_URL); await drain();
    h.taEl.value = 'ws';
    fire(h.taEl, 'input', {});
    fire(h.taEl, 'keydown', enterEv());
    await drain();
    assert('I-len-gate', h.logs.some((l) => l.indexOf('not a turn chunk (len gate)') >= 0));
    assert('I-posted', h.posts.length === 1 && h.posts[0].u === 'https://www.google.com/search?q=ws&udm=50');
    assert('I-no-write', (h.sandbox.__writes || []).length === 0);
  }

  /* L: tiny html body under the gate -> fallback fresh */
  {
    const h = makeHarness({ bodies: ['x', '<div>tiny</div>'] });
    vm.runInContext(src, vm.createContext(h.sandbox));
    h.intervals.forEach((fn) => fn());
    await h.sandbox.fetch(FOLWR_URL); await drain();
    h.taEl.value = 'ws';
    fire(h.taEl, 'input', {});
    fire(h.taEl, 'keydown', enterEv());
    await drain();
    assert('L-len-gate', h.logs.some((l) => l.indexOf('not a turn chunk (len gate)') >= 0));
    assert('L-posted', h.posts.length === 1 && h.posts[0].u === 'https://www.google.com/search?q=ws&udm=50');
  }

  /* J: adl-framed sclwr body -> frames path success */
  {
    const h = makeHarness({ bodies: ['x', ADL_GOOD] });
    vm.runInContext(src, vm.createContext(h.sandbox));
    h.intervals.forEach((fn) => fn());
    await h.sandbox.fetch(FOLWR_URL); await drain();
    h.taEl.value = 'ws';
    fire(h.taEl, 'input', {});
    fire(h.taEl, 'keydown', enterEv());
    await drain();
    assert('J-frames-logged', h.logs.some((l) => l.indexOf('fu-sclwr-frames') === 0 && l.indexOf('writes=1') >= 0));
    assert('J-put-ok', h.logs.some((l) => l.indexOf('fu-sclwr ') === 0 && l.indexOf('ok put=1') >= 0));
    assert('J-no-post', h.posts.length === 0);
    assert('J-ta-cleared', h.taEl.value === '');
  }

  /* K: sclwr fetch reject -> fu-sclwr-err + fallback fresh */
  {
    const h = makeHarness({ fetchMode: 'reject' });
    vm.runInContext(src, vm.createContext(h.sandbox));
    h.intervals.forEach((fn) => fn());
    h.sandbox.fetch(FOLWR_URL).catch(function () {}); await drain();
    assert('K-harvest-anyway', h.logs.some((l) => l.indexOf('fu-sclwr-harvest') === 0));
    h.taEl.value = 'ws';
    fire(h.taEl, 'input', {});
    fire(h.taEl, 'keydown', enterEv());
    await drain();
    assert('K-err-logged', h.logs.some((l) => l.indexOf('fu-sclwr-err') === 0 && l.indexOf('relay down') >= 0));
    assert('K-posted', h.posts.length === 1 && h.posts[0].u === 'https://www.google.com/search?q=ws&udm=50');
  }

  /* M: wrong-flavor harvest urls rejected (the r122 conviction, kept out) */
  {
    const h = makeHarness({});
    vm.runInContext(src, vm.createContext(h.sandbox));
    h.intervals.forEach((fn) => fn());
    await h.sandbox.fetch(FOLIF_BAD); await drain();
    await h.sandbox.fetch(FOLWR_BAD); await drain();
    assert('M-no-folif', !h.logs.some((l) => l.indexOf('fu-folif') === 0));
    assert('M-no-sclwr', !h.logs.some((l) => l.indexOf('fu-sclwr-harvest') === 0));
    h.taEl.value = 'ws';
    fire(h.taEl, 'input', {});
    fire(h.taEl, 'keydown', enterEv());
    await drain();
    assert('M-posted', h.posts.length === 1 && h.posts[0].u === 'https://www.google.com/search?q=ws&udm=50');
    assert('M-no-attempts', !h.logs.some((l) => l.indexOf('fu-scl ') === 0) && !h.logs.some((l) => l.indexOf('fu-sclwr ') === 0));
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
