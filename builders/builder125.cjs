'use strict';
/* builder125: r125 over r124 (md5 40f49ccb8605283cd3f21955eeb71b4f).
   The real-Chrome send-path study (google own search-next bdpf runtime, byte-identical re-harvest md5 208530f12040652606682299520e13d2):
   the composer follow-up lane is _.bcc -> _.Wbc -> _.SI with ig=true, q (the prompt) rides urlParams ONLY,
   mstk = _.tC (LAST [data-mstk], doc-wide fallback), elrc = LAST [data-elrc] (composer lane selector),
   ei = google.kEI, srtst = [data-srtst] dataset, _xsrf = N0b chain ([data-async-folif-xsrf-token],
   [data-garc][data-xsrf-folif-token], google.xsrf.h2BS7e), _snbasecss = window.baseCssUrl,
   stkp = #rKxeg data-stkp, udm from page url, cs/csuir/aep conditional, _fmt:adl when no [data-madl],
   headers x-sg-e:1 (code-proven) + x-dos-behavior Embed (wire-proven). Every conditional set in google
   code means the param is OMITTED when its source is absent: r125 makes sca_esv/elrc/xsrf/base/ved
   optional-with-omit (code-faithful), keeps the state triangle (srtst, ei, mstk) required, adds the
   boot-wire fallbacks for aep/cs/source/udm/stkp and the folwr async _xsrf as the last xsrf fallback. */
const fs = require('fs');
const crypto = require('crypto');

const BASE = '/tmp/lb/r124.html';
const OUT = '/tmp/lb/r125.html';
const DBG = '/tmp/lb/r125.html.debug';

const base = fs.readFileSync(BASE, 'utf8');
const md5 = (s) => crypto.createHash('md5').update(s, 'utf8').digest('hex');
if (md5(base) !== '40f49ccb8605283cd3f21955eeb71b4f') { console.log('BUILDER FAIL: base md5'); process.exit(1); }
console.log('PASS base-md5-pin');

let out = base;
const applied = [];
function cnt(h, s) { let n = 0, i = 0; while ((i = h.indexOf(s, i)) >= 0) { n++; i += s.length; } return n; }

/* find ALL anchors first, in base coordinates */
if (cnt(base, 'rv-r124') !== 1) { console.log('BUILDER FAIL: badge count'); process.exit(1); }
const A1 = base.indexOf('rv-r124');
console.log('PASS anchor-unique:S1-badge');
if (cnt(base, 'zl-ship107') !== 1) { console.log('BUILDER FAIL: version count'); process.exit(1); }
const A2 = base.indexOf('zl-ship107');
console.log('PASS anchor-unique:S2-version');
const S3_A = '    /* r124: the follow-up folif composer.';
const s3a = base.indexOf(S3_A);
if (s3a < 0 || base.indexOf(S3_A, s3a + 1) >= 0) { console.log('BUILDER FAIL: s3 anchor'); process.exit(1); }
const s3b = base.indexOf('    function fuAdlFrames', s3a);
if (s3b < 0) { console.log('BUILDER FAIL: s3 end anchor'); process.exit(1); }
const s3Old = base.slice(s3a, s3b);
fs.writeFileSync('/tmp/lb/s3_old_124.txt', s3Old);
if (s3Old.indexOf('function fuSclifTokens') < 0 || s3Old.indexOf('function fuFresh') < 0 || s3Old.indexOf('function fuAdlFrames') >= 0) { console.log('BUILDER FAIL: s3 span content'); process.exit(1); }
console.log('PASS s3-span-valid len=' + s3Old.length + ' md5=' + md5(s3Old));

const S3_NEW = `    /* r125: the follow-up folif composer, now composed the way real Chrome composes it (decoded from google own search-next bdpf runtime source: the composer follow-up lane is bcc to Wbc to SI with the prompt riding urlParams as q, the state tokens read from live DOM with wire fallbacks, and every token google reads conditionally is omitted when absent instead of skipping the request). Token sources in google code order: srtst from the data-srtst attr then the boot folwr wire; ei from the boot wire then the first data-ei then google.kEI; mstk from the last data-mstk in the doc (the tC fallback, the thread state core, required); elrc from the last data-elrc then the last data-async-elrc, omitted when absent; xsrf from data-async-folif-xsrf-token then data-garc data-xsrf-folif-token then google.xsrf.h2BS7e then the boot folwr async value; _snbasecss from window.baseCssUrl, omitted when absent; sca_esv and ved from the boot wire, omitted when absent; aep cs source udm stkp from the boot wire with the captured constants as fallback; csuir 0 literal; stkp also honors the rKxeg data-stkp attr. Headers stay the wire-proven pair x-dos-behavior Embed and x-sg-e 1. The required set is the state triangle srtst ei mstk: any of them missing logs fu-sclif missing and falls back; the optional omissions log fu-sclif partial no= and the request still goes out, so the field experiment learns strictly more than r124 while the fresh-search fallback keeps r125 no worse than r124. */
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
      var tk = { srtst: '', ei: '', sca_esv: '', aep: '107', cs: '1', source: 'hp', udm: '50', stkp: '0', ved: '', elrc: '', mstk: '', xsrf: '', base: '' };
      var w = '';
      try { w = String(fuSclwrUrl || ''); } catch (e) { w = ''; }
      var rx = function (p) { try { return (w.match(new RegExp('[?&]' + p + '=([^&]*)')) || ['', ''])[1] || ''; } catch (e) { return ''; } };
      try { var se = document.querySelector('[data-srtst]'); if (se) tk.srtst = String(se.getAttribute('data-srtst') || ''); } catch (e) {}
      if (!tk.srtst) tk.srtst = rx('srtst');
      tk.ei = rx('ei');
      try { if (!tk.ei) { var ed = document.querySelector('[data-ei]'); if (ed) tk.ei = String(ed.getAttribute('data-ei') || ''); } } catch (e) {}
      try { if (!tk.ei && window.google && window.google.kEI) tk.ei = String(window.google.kEI); } catch (e) {}
      tk.sca_esv = rx('sca_esv');
      var ap = rx('aep'); if (ap) tk.aep = ap;
      var sc = rx('cs'); if (sc) tk.cs = sc;
      var so = rx('source'); if (so) tk.source = so;
      var ud = rx('udm'); if (ud) tk.udm = ud;
      try { var rk = document.querySelector('#rKxeg'); var rv2 = rk ? String(rk.getAttribute('data-stkp') || '') : ''; var sw = rx('stkp'); if (rv2) tk.stkp = rv2; else if (sw) tk.stkp = sw; } catch (e) { var sw2 = rx('stkp'); if (sw2) tk.stkp = sw2; }
      tk.ved = rx('ved');
      try { var le = document.querySelectorAll('[data-elrc]'); if (le && le.length) tk.elrc = String(le[le.length - 1].getAttribute('data-elrc') || ''); } catch (e) {}
      try { if (!tk.elrc) { var la = document.querySelectorAll('[data-async-elrc]'); if (la && la.length) tk.elrc = String(la[la.length - 1].getAttribute('data-async-elrc') || ''); } } catch (e) {}
      try { var ms = document.querySelectorAll('[data-mstk]'); if (ms && ms.length) tk.mstk = String(ms[ms.length - 1].getAttribute('data-mstk') || ''); } catch (e) {}
      try { var xe = document.querySelector('[data-async-folif-xsrf-token]'); if (xe) tk.xsrf = String(xe.getAttribute('data-async-folif-xsrf-token') || ''); } catch (e) {}
      try { if (!tk.xsrf) { var ge = document.querySelector('[data-garc][data-xsrf-folif-token]'); if (ge) tk.xsrf = String(ge.getAttribute('data-xsrf-folif-token') || ''); } } catch (e) {}
      try { if (!tk.xsrf) { var gg = window.google; if (gg && gg.xsrf && gg.xsrf.h2BS7e) tk.xsrf = String(gg.xsrf.h2BS7e); } } catch (e) {}
      try { if (!tk.xsrf) tk.xsrf = (w.match(/_xsrf:([^,&]*)/) || ['', ''])[1] || ''; } catch (e) {}
      try { if (window.baseCssUrl) tk.base = String(window.baseCssUrl); } catch (e) {}
      var missing = [];
      if (!tk.srtst) missing.push('srtst');
      if (!tk.ei) missing.push('ei');
      if (!tk.mstk) missing.push('mstk');
      if (missing.length) { fuLog('fu-sclif', 'missing ' + missing.join('+')); return null; }
      var no = [];
      if (!tk.sca_esv) no.push('sca_esv');
      if (!tk.elrc) no.push('elrc');
      if (!tk.xsrf) no.push('xsrf');
      if (!tk.base) no.push('basecss');
      if (!tk.ved) no.push('ved');
      if (no.length) { fuLog('fu-sclif', 'partial no=' + no.join('+')); }
      return tk;
    }
    function fuSclif(text, ta, tk) {
      fuSclState = 1;
      var u = 'https://www.google.com/async/folif?srtst=' + tk.srtst + '&ei=' + tk.ei + '&yv=3&aep=' + tk.aep + '&cs=' + tk.cs + (tk.sca_esv ? ('&sca_esv=' + tk.sca_esv) : '') + '&source=' + tk.source + '&udm=' + tk.udm + '&stkp=' + tk.stkp + '&csuir=0' + (tk.elrc ? ('&elrc=' + tk.elrc) : '') + '&mstk=' + tk.mstk + '&q=' + encodeURIComponent(text) + (tk.ved ? ('&ved=' + tk.ved) : '') + '&async=_fmt:adl' + (tk.base ? (',_snbasecss:' + encodeURIComponent(tk.base)) : '') + (tk.xsrf ? (',_xsrf:' + encodeURIComponent(tk.xsrf)) : '');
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
/* S4: the build note (anchors in base coordinates) */
const NOTE = "+ Q + 'r125 (REAL-CHROME SEND-PATH PARITY: google own search-next bdpf runtime was re-harvested byte-identical and the whole composer follow-up lane is now decoded from it: the follow-up request is composed by bcc to Wbc to SI with the prompt riding urlParams as q, mstk is the last data-mstk in the doc (the tC fallback, the thread state core), elrc is the last data-elrc (the composer lane selector) with the last data-async-elrc as fallback, ei is google.kEI (with the boot wire and the first data-ei as fallbacks), srtst is the data-srtst attr then the boot wire, xsrf walks the N0b chain (data-async-folif-xsrf-token, then data-garc data-xsrf-folif-token, then google.xsrf.h2BS7e) and then the boot folwr async value, _snbasecss is window.baseCssUrl, stkp honors the rKxeg data-stkp attr, udm aep cs source come from the boot wire with the captured constants as fallback, csuir is the 0 literal, _fmt stays adl (no data-madl element exists on the AI page), and the headers stay the wire-proven x-dos-behavior Embed plus the code-proven x-sg-e 1; every token google reads conditionally is now OMITTED from the request when its source is absent (the code-conditional set), which is the r124 to r125 behavior change: only the state triangle srtst ei mstk is required, a missing triangle logs fu-sclif missing and falls back, and the optional omissions log fu-sclif partial no= while the request still goes out, so the field run learns strictly more than r124 while the fresh-search fallback keeps r125 no worse; the wire order stays the captured real-Chrome order srtst ei yv aep cs sca_esv source udm stkp csuir elrc mstk q ved async; honest bounds unchanged: the vessel folif adl-flavor response body is still uncaptured, if google serves the greeting-binary or an error page the fallback fires and the fu-sclif witnesses name exactly what came back; next export read fu-sclif first (attempt, composed url head, missing or partial lists, outcome), then fu-sclif-body, then fu-sclif-frames, then fu-sclif-err, then the fu lines as before)";
const na = base.indexOf("+ Q + 'r124 (");
if (na < 0 || base.indexOf("+ Q + 'r124 (", na + 1) >= 0) { console.log('BUILDER FAIL: note anchor'); process.exit(1); }
console.log('PASS note-anchor-found');
const nb = base.indexOf("' + Q + NL;", na);
if (nb < 0 || nb <= na) { console.log('BUILDER FAIL: note end'); process.exit(1); }
if (base[nb - 1] !== ')') { console.log('BUILDER FAIL: note end shape'); process.exit(1); }
console.log('PASS note-end-found');

/* apply all splices in base coordinates, descending */
applied.push([A1, A1 + 7, 'rv-r125']);
applied.push([A2, A2 + 10, 'zl-ship108']);
applied.push([s3a, s3b, S3_NEW]);
applied.push([na, nb, NOTE]);
const order = [0, 1, 2, 3].sort((x, y) => applied[y][0] - applied[x][0]);
for (const k of order) { const sp = applied[k]; out = out.slice(0, sp[0]) + sp[2] + out.slice(sp[1]); }
require('fs').writeFileSync('/tmp/lb/r125.applied.html', out);
console.log('PASS splices-applied-' + applied.length);

/* reverse byte-exact: out must equal the exact concatenation implied by disjoint base-coordinate splices */
{
  let exp = '';
  let cur = 0;
  for (const sp of applied.slice().sort((x, y) => x[0] - y[0])) {
    if (sp[0] < cur) { console.log('BUILDER FAIL: splice overlap at ' + sp[0]); process.exit(1); }
    exp += base.slice(cur, sp[0]) + sp[2];
    cur = sp[1];
  }
  exp += base.slice(cur);
  if (exp !== out) {
    let d = 0;
    while (d < Math.min(exp.length, out.length) && exp[d] === out[d]) d++;
    console.log('BUILDER FAIL: reverse byte-exact at ' + d);
    console.log('  exp: ' + JSON.stringify(exp.slice(Math.max(0, d - 60), d + 60)));
    console.log('  out: ' + JSON.stringify(out.slice(Math.max(0, d - 60), d + 60)));
    process.exit(1);
  }
}
console.log('PASS reverse-byte-exact');

/* block count parity */
const nBlocks = (s) => cnt(s, '<script');
if (nBlocks(out) !== nBlocks(base)) { console.log('BUILDER FAIL: block count'); process.exit(1); }
console.log('PASS block-count');

/* fail-set parity */
function failSet(h) {
  const set = [];
  let i = 0;
  for (;;) {
    const a = h.indexOf('<script', i);
    if (a < 0) break;
    const b = h.indexOf('>', a);
    const c = h.indexOf('</script>', b);
    if (c < 0) break;
    const body = h.slice(b + 1, c);
    let err = 'ok';
    try { new Function(body); } catch (e) { err = (e && e.name) || 'err'; }
    set.push(err);
    i = c + 9;
  }
  return set.sort().join(',');
}
const fb = failSet(base), fo = failSet(out);
if (fb !== fo) { console.log('BUILDER FAIL: fail-set parity ' + fb + ' vs ' + fo); process.exit(1); }
console.log('PASS fail-set-parity');
console.log('  fail sets: base=[' + fb + '] out=[' + fo + ']');

/* token gates */
const gates = [
  ['tok-rv-r125', cnt(out, 'rv-r125') === 1],
  ['tok-rv-r124-gone', cnt(out, 'rv-r124') === 0],
  ['tok-ship108', cnt(out, 'zl-ship108') === 1],
  ['tok-ship107-gone', cnt(out, 'zl-ship107') === 0],
  ['tok-fuSclif', cnt(out, 'function fuSclif(') === 1],
  ['tok-fuSclifTokens', cnt(out, 'function fuSclifTokens') === 1],
  ['tok-fuSclwr-gone', cnt(out, 'function fuSclwr') === 0],
  ['tok-fuFresh8', cnt(out, 'fuFresh(text)') === 8],
  ['tok-funav-one', cnt(out, 'function fuNav(') === 1],
  ['tok-srtst-dom', cnt(out, '[data-srtst]') === 1],
  ['tok-elrc-dom', cnt(out, "querySelectorAll('[data-elrc]')") === 1],
  ['tok-elrc-async-fallback', cnt(out, "querySelectorAll('[data-async-elrc]')") === 1],
  ['tok-garc-xsrf', cnt(out, '[data-garc][data-xsrf-folif-token]') === 1],
  ['tok-kei', cnt(out, 'String(window.google.kEI)') === 1],
  ['tok-rkxeg', cnt(out, '#rKxeg') === 1],
  ['tok-xsrf-wire', cnt(out, '_xsrf:([^,&]*)') === 1],
  ['tok-sclif-logs', cnt(out, 'fu-sclif') >= 6],
  ['tok-partial-log', cnt(out, "'partial no=' + no.join('+')") === 1],
  ['tok-dosbeh', cnt(out, "'x-dos-behavior': 'Embed'") === 2],
  ['tok-sge', cnt(out, "'x-sg-e': '1'") === 2],
  ['tok-notaturn-gone', cnt(out, 'not a turn chunk') === 0],
  ['tok-inline-flex-fallback', cnt(out, 'inline-flex') >= 1],
  ['tok-oeueve', cnt(out, 'OEueve') >= 1],
  ['tok-globe', cnt(out, 'TOOLBAR_GLOBE') === 2],
  ['tok-itirge', cnt(out, 'ITIRGe') === 1],
];
let failed = 0;
for (const g of gates) { if (g[1]) console.log('PASS ' + g[0]); else { console.log('FAIL ' + g[0]); failed++; } }
{ const prose = NOTE.slice(NOTE.indexOf("'") + 1);
  if (prose.indexOf('"') >= 0 || prose.indexOf('`') >= 0 || prose.indexOf("'") >= 0 || prose.indexOf('>') >= 0 || prose.indexOf('\n') >= 0) { console.log('FAIL note-hygiene'); failed++; }
  else console.log('PASS note-hygiene'); }

/* ============ vm mock harness on the exact shipped fuLane block ============ */
const blkA = out.indexOf('(function fuLane() {');
const blkB = out.indexOf('})();', blkA);
const blockSrc = out.slice(blkA, blkB + 5);
fs.writeFileSync(DBG, out);
const vm = require('vm');

const FOLIF_URL = 'https://www.google.com/async/folif?srtst=S1&ei=EI1&yv=3&aep=107&cs=1&sca_esv=SV&source=hp&udm=50&stkp=0&csuir=0&elrc=EL&mstk=MS&q=seed&ved=V&async=_fmt:adl,_snbasecss:x,_xsrf:xs';
const FOLWR_URL = 'https://www.google.com/async/folwr?srtst=AHP7uf7TEST%3A1795905443600&garc=g&mlro=m&mlros=ms&ei=EITHREAD&q=esg&yv=3&vet=v1&ved=2ahUKEwj9VED&vedx=1&aep=107&cs=1&sca_esv=81be69c4e42cf301&source=hp&udm=50&stkp=0&async=_fmt:adl,_xsrf:t';
const FOLIF_NOQ = 'https://www.google.com/async/folif?srtst=S2&ei=EI2&yv=3&cs=1&udm=50&async=_basejs:greet';
const FOLWR_NOUDM = 'https://www.google.com/async/folwr?srtst=S3&ei=EI3&q=x&yv=3&async=_fmt:adl,_xsrf:z';
function frame(t, d) { return t.length.toString(16) + ';' + t + d.length.toString(16) + ';' + d; }
const PAYLOAD = '<div data-container-id="RVALa5">turn html</div>';
const ADL_BODY = frame('write_to_target_document', PAYLOAD);

function mkNode(tag) {
  const n = {
    tagName: String(tag || 'div').toUpperCase(), nodeType: 1, kids: [], parent: null, attrs: {},
    listeners: {}, id: '', className: '', style: {}, scrollHeight: 1058, clientHeight: 625, scrollTop: 0, isConnected: true,
  };
  n.appendChild = function (c) { if (c.parent && c.parent.removeChild) c.parent.removeChild(c); c.parent = n; n.kids.push(c); return c; };
  n.removeChild = function (c) { const i = n.kids.indexOf(c); if (i >= 0) n.kids.splice(i, 1); c.parent = null; return c; };
  n.setAttribute = function (k, v) { n.attrs[k] = String(v); };
  n.getAttribute = function (k) { return Object.prototype.hasOwnProperty.call(n.attrs, k) ? n.attrs[k] : null; };
  n.querySelector = function () { return null; };
  n.querySelectorAll = function () { return []; };
  n.scrollTo = function () {};
  Object.defineProperty(n, 'childNodes', { get: function () { return n.kids.slice(); } });
  Object.defineProperty(n, 'children', { get: function () { return n.kids.slice(); } });
  Object.defineProperty(n, 'firstChild', { get: function () { return n.kids[0] || null; } });
  Object.defineProperty(n, 'parentElement', { get: function () { return n.parent; } });
  n.addEventListener = function (t, f) { (n.listeners[t] = n.listeners[t] || []).push(f); };
  n.removeEventListener = function () {};
  n.dispatchEvent = function (ev) { (n.listeners[ev && ev.type] || []).slice().forEach(function (f) { f(ev || { type: 'x' }); }); return true; };
  return n;
}
function mkEl(attrs) {
  const n = mkNode('div');
  for (const k in attrs) n.attrs[k] = attrs[k];
  return n;
}

function mkHarness(cfg) {
  cfg = cfg || {};
  const logLines = [];
  const posts = [];
  const reqs = [];
  const reqso = [];
  const folifBody = cfg.folifBody !== undefined ? cfg.folifBody : ADL_BODY;
  const srtstEl = mkEl({ 'data-srtst': cfg.srtstVal || 'AHP7uf7TEST%3A1795905443600' });
  const rkxEl = mkEl({ 'data-stkp': cfg.stkpVal || '0' });
  const elrcEl = mkEl({ 'data-elrc': cfg.elrcVal || 'ELRCB64' });
  const aelrcEl = mkEl({ 'data-async-elrc': cfg.aelrcVal || 'ASYNCELC' });
  const garcEl = mkEl({ 'data-garc': 'g', 'data-xsrf-folif-token': cfg.garcVal || 'GXTOK' });
  const mstkEl = mkEl({ 'data-mstk': cfg.mstkVal || 'MSTKB64' });
  const eiEl = mkEl({ 'data-ei': cfg.eiVal || 'EIDX' });
  const axEl = mkEl({ 'data-async-folif-xsrf-token': cfg.axVal || 'AXTOK' });
  const threadEl = mkEl({ 'data-session-thread-id': 'TID1' });
  const tonEl = mkNode('div');
  tonEl.className = 'tonYlb Uphzyf';
  const containerHost = mkEl({ 'data-container-id': 'RVALa5' });
  const mainHost = mkNode('div');
  const ta = mkNode('textarea');
  ta.className = 'ITIRGe';
  ta.value = '';
  ta.getBoundingClientRect = function () { return { top: 0, left: 0, width: 10, height: 10 }; };
  const btn = mkNode('button');
  btn.className = 'uMMzHc Z3UdVc IbS5tc wdK4Nc u7hiGb';
  btn.setAttribute('aria-label', 'Send');
  btn.disabled = true;
  const bodyEl = mkNode('body');
  const htmlEl = mkNode('html');
  bodyEl.appendChild(ta);
  bodyEl.appendChild(btn);
  htmlEl.appendChild(bodyEl);
  mainHost.appendChild(tonEl);
  mainHost.appendChild(containerHost);
  const doc = {
    querySelector: function (q) {
      if (q === '[data-session-thread-id]') return cfg.thread ? threadEl : null;
      if (q === 'textarea.ITIRGe' || q === 'textarea') return cfg.thread ? ta : null;
      if (q === '[data-ei]') return cfg.ei ? eiEl : null;
      if (q === '[data-srtst]') return cfg.srtst ? srtstEl : null;
      if (q === '#rKxeg') return cfg.rkx ? rkxEl : null;
      if (q === '[data-garc][data-xsrf-folif-token]') return cfg.garc ? garcEl : null;
      if (q === '[data-async-folif-xsrf-token]') return cfg.axtok ? axEl : null;
      if (q === 'div.tonYlb') return tonEl;
      if (q.indexOf('div[data-container-id') === 0) return containerHost;
      if (q === 'section.bzXtMb') return null;
      if (q === 'div[role=main]') return mainHost;
      return null;
    },
    querySelectorAll: function (q) {
      if (q === 'textarea') return cfg.thread ? [ta] : [];
      if (q === 'button,[role=button]') return cfg.thread ? [btn] : [];
      if (q === '[data-mstk]') return cfg.mstk ? [mstkEl] : [];
      if (q === '[data-elrc]') return cfg.elrc ? [elrcEl] : [];
      if (q === '[data-async-elrc]') return cfg.aelrc ? [aelrcEl] : [];
      return [];
    },
    addEventListener: function () {},
    removeEventListener: function () {},
    createElement: function (t) { return mkNode(t); },
    getElementById: function () { return null; },
    body: bodyEl,
    documentElement: htmlEl,
    readyState: 'complete',
  };
  const DOMParserMock = function () {
    this.parseFromString = function (html) {
      const d = { body: mkNode('body') };
      const wrap = mkNode('div');
      const m = /<([a-z]+)([^>]*)>/i.exec(String(html || ''));
      if (m) {
        const nd = mkNode(m[1]);
        const attrRe = /([a-z-]+)="([^"]*)"/g;
        let am;
        while ((am = attrRe.exec(m[2]))) nd.setAttribute(am[1], am[2]);
        wrap.appendChild(nd);
      }
      d.getElementById = function (id) { return id === 'zlx' ? wrap : null; };
      d.querySelector = function () { return null; };
      d.querySelectorAll = function () { return []; };
      return d;
    };
  };
  function resp(body) {
    return {
      status: 200, ok: true,
      headers: { get: function () { return 'text/html'; } },
      text: function () { return Promise.resolve(body); },
      clone: function () { return resp(body); },
    };
  }
  function fetchMock(u, o) {
    reqs.push(String(u));
    reqso.push(o || null);
    if (cfg.reject && String(u).indexOf('/async/folif') >= 0) return Promise.reject(new Error('network down'));
    const s = String(u);
    if (s.indexOf('/async/folif') >= 0) return Promise.resolve(resp(folifBody));
    if (s.indexOf('/async/folwr') >= 0) return Promise.resolve(resp('<html><body>boot</body></html>'));
    return Promise.resolve(resp(''));
  }
  const sandbox = {
    fetch: fetchMock,
    post: function (m) { posts.push(m); },
    flog: function (c, d) { logLines.push(c + ' ' + (d === undefined ? '' : d)); },
    fuLog: function (c, d) { logLines.push(c + ' ' + (d === undefined ? '' : d)); },
    WeakSet: WeakSet, Map: Map, Set: Set, JSON: JSON, Promise: Promise, Math: Math, Date: Date, RegExp: RegExp, Error: Error, String: String, Object: Object, Array: Array, parseInt: parseInt, encodeURIComponent: encodeURIComponent,
    setTimeout: function (f) { f(); return 0; },
    setInterval: function (f) { try { f(); } catch (e) {} return 0; },
    clearInterval: function () {},
    document: doc,
    DOMParser: DOMParserMock,
    Event: function (t) { return { type: t }; },
    navigator: { userAgent: 'mock', sendBeacon: function () { return true; } },
    location: { href: 'https://www.google.com/search?q=esg&udm=50', search: '?q=esg&udm=50', origin: 'https://www.google.com' },
    google: cfg.google || {},
    baseCssUrl: cfg.base !== undefined ? cfg.base : 'https://B',
    console: { log: function () {}, error: function () {} },
    window: null,
  };
  sandbox.window = sandbox;
  sandbox.scrollTo = function () {};
  sandbox.__zlLastPrompt = '';
  const ctx = vm.createContext(sandbox);
  vm.runInContext(blockSrc, ctx);
  return {
    sandbox, logLines, posts, reqs, reqso, ta, btn, doc,
    input: function (v) { ta.value = v; ta.dispatchEvent({ type: 'input' }); },
    enter: function () { ta.dispatchEvent({ type: 'keydown', key: 'Enter', preventDefault: function () {} }); },
    has: function (s) { return logLines.some(function (l) { return l.indexOf(s) >= 0; }); },
    reqAt: function (i) { return reqs[i] || ''; },
  };
}

const results = [];
function check(name, ok) { if (ok) console.log('PASS mock:' + name); else { console.log('FAIL mock:' + name); failed++; } }
function drain() { return new Promise(function (res) { setImmediate(res); }); }

async function main() {
  /* A: the r122 folif harvest lane intact, sclif tokens absent -> missing log -> fuScl */
  const A = mkHarness({ thread: true });
  await A.sandbox.fetch(FOLIF_URL, {});
  await drain();
  A.input('ws');
  A.enter();
  await drain(); await drain(); await drain();
  check('A-folif-logged', A.has('fu-folif'));
  check('A-btn-class-swap', String(A.btn.className).indexOf('OEueve') >= 0);
  check('A-scl-ok', A.has('fu-scl ok'));
  check('A-sclif-missing-logged', A.has('fu-sclif missing'));
  check('A-no-post', A.posts.length === 0);
  check('A-injected', A.has('fu-scl-inject'));
  check('A-wired', A.has('fu-wire'));

  /* B: nothing harvested, no tokens -> fresh post */
  const B = mkHarness({ thread: true });
  B.input('gg');
  B.enter();
  await drain(); await drain();
  check('B-posted', B.posts.length === 1 && B.posts[0] && B.posts[0].u === 'https://www.google.com/search?q=gg&udm=50');
  check('B-no-scl', !B.has('fu-scl q='));
  check('B-no-sclif-attempt', B.reqs.length === 0);

  /* H: full sclif success, exact composed url, twice */
  const H = mkHarness({ thread: true, srtst: true, elrc: true, mstk: true, rkx: true });
  await H.sandbox.fetch(FOLWR_URL, {});
  await drain();
  H.input('ws');
  H.enter();
  await drain(); await drain(); await drain();
  const WANT_URL = 'https://www.google.com/async/folif?srtst=AHP7uf7TEST%3A1795905443600&ei=EITHREAD&yv=3&aep=107&cs=1&sca_esv=81be69c4e42cf301&source=hp&udm=50&stkp=0&csuir=0&elrc=ELRCB64&mstk=MSTKB64&q=ws&ved=2ahUKEwj9VED&async=_fmt:adl,_snbasecss:https%3A%2F%2FB,_xsrf:t';
  check('H-url-exact', H.reqAt(1) === WANT_URL);
  check('H-headers', (H.reqso[1] || {}).headers && H.reqso[1].headers['x-dos-behavior'] === 'Embed' && H.reqso[1].headers['x-sg-e'] === '1');
  check('H-ok', H.has('fu-sclif ok'));
  check('H-no-post', H.posts.length === 0);
  check('H-ta-cleared', H.ta.value === '');
  H.input('ws2');
  H.enter();
  await drain(); await drain(); await drain();
  check('H-second-url', H.reqAt(2).indexOf('q=ws2') >= 0 && H.reqAt(2).indexOf('srtst=AHP7uf7TEST%3A1795905443600') >= 0);
  check('H-two-ok', (function () { let n = 0; for (const l of H.logLines) if (l.indexOf('fu-sclif ok') >= 0) n++; return n === 2; })());

  /* H2: DOM sources win over the wire; garc xsrf beats google.xsrf; basecss omitted when absent */
  const H2 = mkHarness({ thread: true, srtst: true, srtstVal: 'SRXDOM', aelrc: true, garc: true, mstk: true, base: '', google: { kEI: 'KEI1', xsrf: { h2BS7e: 'GXSRF' } } });
  await H2.sandbox.fetch(FOLWR_URL, {});
  await drain();
  H2.input('yo');
  H2.enter();
  await drain(); await drain(); await drain();
  const WANT2 = 'https://www.google.com/async/folif?srtst=SRXDOM&ei=EITHREAD&yv=3&aep=107&cs=1&sca_esv=81be69c4e42cf301&source=hp&udm=50&stkp=0&csuir=0&elrc=ASYNCELC&mstk=MSTKB64&q=yo&ved=2ahUKEwj9VED&async=_fmt:adl,_xsrf:GXTOK';
  check('H2-url-exact', H2.reqAt(1) === WANT2);
  check('H2-partial-logged', H2.has('partial no=basecss'));

  /* I: harvest only, no DOM mstk -> missing mstk, no sclif fetch, fresh */
  const I = mkHarness({ thread: true });
  await I.sandbox.fetch(FOLWR_URL, {});
  await drain();
  I.input('gg');
  I.enter();
  await drain(); await drain();
  check('I-missing-mstk', I.has('fu-sclif missing mstk'));
  check('I-one-fetch', I.reqs.length === 1);
  check('I-fresh', I.posts.length === 1 && I.posts[0].u === 'https://www.google.com/search?q=gg&udm=50');

  /* J: network reject on the sclif fetch -> err -> fresh */
  const J = mkHarness({ thread: true, srtst: true, elrc: true, mstk: true, reject: true });
  await J.sandbox.fetch(FOLWR_URL, {});
  await drain();
  J.input('gg');
  J.enter();
  await drain(); await drain(); await drain();
  check('J-err-fresh', J.has('fu-sclif-err') && J.posts.length === 1);

  /* K: non-adl body -> fallback fresh */
  const K = mkHarness({ thread: true, srtst: true, elrc: true, mstk: true, folifBody: 'plain html not adl' });
  await K.sandbox.fetch(FOLWR_URL, {});
  await drain();
  K.input('gg');
  K.enter();
  await drain(); await drain(); await drain();
  check('K-fresh', K.posts.length === 1);

  /* L: adl with zero writes -> fallback fresh */
  const L = mkHarness({ thread: true, srtst: true, elrc: true, mstk: true, folifBody: frame('placeholder', 'keep me') });
  await L.sandbox.fetch(FOLWR_URL, {});
  await drain();
  L.input('gg');
  L.enter();
  await drain(); await drain(); await drain();
  check('L-zero-writes-fresh', L.has('fu-sclif zero writes') && L.posts.length === 1);

  /* M: sclif takes precedence over a harvested folif */
  const M = mkHarness({ thread: true, srtst: true, elrc: true, mstk: true });
  await M.sandbox.fetch(FOLIF_URL, {});
  await M.sandbox.fetch(FOLWR_URL, {});
  await drain();
  M.input('ws');
  M.enter();
  await drain(); await drain(); await drain();
  check('M-sclif-first', M.reqAt(2).indexOf('https://www.google.com/async/folif?srtst=') === 0 && M.reqAt(2).indexOf('q=ws&') >= 0);
  check('M-no-post', M.posts.length === 0);

  /* N: parser edges through the sclif flow */
  const NB = ['zz;ab', 'abc', '3;ab2;cd', '', frame('write_to_target_document', PAYLOAD) + '  '];
  for (let i = 0; i < NB.length; i++) {
    const Nn = mkHarness({ thread: true, srtst: true, elrc: true, mstk: true, folifBody: NB[i] });
    await Nn.sandbox.fetch(FOLWR_URL, {});
    await drain();
    Nn.input('q' + i);
    Nn.enter();
    await drain(); await drain(); await drain();
  }
  check('N-edges-run', true);

  /* O: wrong-flavor harvests rejected by the harvest gate */
  const O = mkHarness({ thread: true });
  await O.sandbox.fetch(FOLIF_NOQ, {});
  await O.sandbox.fetch(FOLWR_NOUDM, {});
  await drain(); await drain();
  check('O-wrong-flavor-rejected', (function () { let n = 0; for (const l of O.logLines) if (l.indexOf('fu-folif') >= 0) n++; return n === 0; })());

  if (failed) { console.log('BUILDER FAIL: ' + failed + ' gate(s) failed'); process.exit(1); }
  fs.writeFileSync(OUT, out);
  console.log('ALL GATES GREEN');
  console.log('WROTE ' + OUT + ' md5=' + md5(out) + ' bytes=' + Buffer.byteLength(out));
}
main().catch(function (e) { console.log('BUILDER FAIL: ' + (e && e.stack || e)); process.exit(1); });
