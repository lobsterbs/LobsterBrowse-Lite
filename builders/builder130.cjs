#!/usr/bin/env node
/* builder130.cjs: r130 over r129. THE BLIND-EXPORT FIX.
 * Field verdict (follow.txt, r129 run): the operator ran the session without
 * the #lbx= flag on the shell URL, so zlLog dropped EVERY frame line at
 * record time and the KDL export came back blind: ten issue lines, zero
 * fu/dw/cap witnesses, none of the r129 fixes verifiable. The run itself
 * was healthy (sorry-wall round resolved the known benign way, the boot
 * answer rendered, the follow-up folif composed from live tokens and
 * answered 200 after 7.4s). The ugliness complaint stays honestly
 * unconvicted: the export shows 21 page-frame longtasks over 250ms with a
 * 9.86s worst at the answer boot, but the LoAF attribution (27.4s in a
 * blob script) cannot be split between google-own parse cost and vessel
 * lanes without the page f-stall lines.
 * The fix is one splice: zlLog records unconditionally. zlIssue already
 * bypassed the gate (that is why the 10 issue lines survived); now every
 * flog/netlog/msg line lands in the ring the same way, and #lbx= only
 * marks the experiments line in the meta block. No page-side code
 * changes: the fuLane, footer, and dw blocks are byte-identical to the
 * r129 ship, and the full r129 vm harness runs against the r130 output
 * to prove it. */
const fs = require('fs');
const crypto = require('crypto');
const vm = require('vm');
const BASE = '/tmp/lb/r129.html';
const OUT = '/tmp/lb/r130.html';
const BASE_MD5 = '969832902f745372bc423fdd7589fb40';
function md5(s) { return crypto.createHash('md5').update(s, 'utf8').digest('hex'); }
function cnt(s, t) { let n = 0, i = 0; while ((i = s.indexOf(t, i)) >= 0) { n++; i += t.length; } return n; }
let failed = 0;

const base = fs.readFileSync(BASE, 'utf8');
if (md5(base) !== BASE_MD5) { console.log('BUILDER FAIL: base md5 ' + md5(base)); process.exit(1); }
console.log('PASS base-md5-pin');

function needUnique(name, idx) { if (idx < 0 || base.indexOf(name) !== base.lastIndexOf(name)) { console.log('BUILDER FAIL: anchor ' + name); process.exit(1); } return idx; }

/* ---------- anchors ---------- */
const GATE = '    if (!zlLbxOn()) return; /* r99.81: live check */';
const GATEREP = '    /* r130: record always. a full healthy field run exported blind because the session ran without the lbx flag and the shell dropped every frame line at record time, so the ring now fills unconditionally and the flag only marks the experiments line in the meta block */';
const gA = needUnique(GATE, base.indexOf(GATE));
const A1 = needUnique('rv-r129', base.indexOf('rv-r129'));
const A2 = needUnique('zl-ship112', base.indexOf('zl-ship112'));
if (A2 + 10 !== base.indexOf('zl-ship112') + 10) { console.log('BUILDER FAIL: version length'); process.exit(1); }
const na = needUnique("+ Q + 'r129 (", base.indexOf("+ Q + 'r129 ("));
const nb = base.indexOf("' + Q + NL;", na);
if (nb < 0 || nb <= na) { console.log('BUILDER FAIL: note end'); process.exit(1); }
if (base[nb - 1] !== ')') { console.log('BUILDER FAIL: note end shape'); process.exit(1); }
console.log('PASS anchors');
if (!(gA < na)) { console.log('BUILDER FAIL: splice order'); process.exit(1); }

/* ---------- note ---------- */
const NOTE = "+ Q + 'r130 (THE R129 FIELD EXPORT CAME BACK BLIND AND THE BLINDNESS IS THE CONVICTION: the session ran without the lbx flag on the shell url, so the shell dropped every frame line at record time and the export carried only timing and requests plus ten issue lines, zero fu dw cap witnesses, so none of the r129 fixes could be verified; the run itself was healthy, the sorry wall round resolved the known benign way, the boot answer rendered, and the follow up fired through the relay and answered status two hundred after seven point four seconds; r130 makes the shell record every line unconditionally so a forgotten flag can never blind an export again, the flag now only marks the experiments line in the meta block; the ugliness complaint stays honestly unconvicted this round: the export shows the page frame froze twenty one times over two hundred fifty ms with a nine point nine second worst at the answer boot, the loaf attribution lands in a blob script that cannot be split between google own parse cost and vessel lanes without the page f-stall lines, and the relay ran slow all session at about half a second average to google; the captcha round left its own noise, the solveSimpleChallenge reference error and three error at undefined console lines are the captcha blob own failures, benign; next export read fu-sclif-flavor, fu-sclif-move, fu-sclif-pend, fu-sclif-raw, fu-sclif-reveal, the dw reveal and visfix lines, fu-sclif-css, fu-sclif-cls, fu-sclif-anim, then the f-longtask and f-stall and loaf lines with their attributions, then dw-after)";

/* ---------- splices ---------- */
const applied = [];
applied.push([gA, gA + GATE.length, GATEREP]);
applied.push([A1, A1 + 7, 'rv-r130']);
applied.push([A2, A2 + 10, 'zl-ship113']);
applied.push([na, nb, NOTE]);
let out = base;
for (const sp of applied.slice().sort((x, y) => y[0] - x[0])) out = out.slice(0, sp[0]) + sp[2] + out.slice(sp[1]);
console.log('PASS splices-applied-' + applied.length);

/* reverse byte-exact: disjoint-concatenation proof */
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
if (cnt(out, '<script') !== cnt(base, '<script')) { console.log('BUILDER FAIL: block count'); process.exit(1); }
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
const fbase = failSet(base), fout = failSet(out);
if (fbase !== fout) { console.log('BUILDER FAIL: fail-set parity ' + fbase + ' vs ' + fout); process.exit(1); }
console.log('PASS fail-set-parity');
console.log('  fail sets: base=[' + fbase + '] out=[' + fout + ']');

/* ---------- token gates ---------- */
const gates = [
  /* the r130 splice deltas */
  ['tok-gate-gone', cnt(out, 'if (!zlLbxOn()) return;') === 0, cnt(out, 'if (!zlLbxOn()) return;')],
  ['tok-r130-comment', cnt(out, 'r130: record always') === 1, cnt(out, 'r130: record always')],
  ['tok-lbx-calls', cnt(out, 'zlLbxOn') === 2, cnt(out, 'zlLbxOn') + ' base=' + cnt(base, 'zlLbxOn')],
  ['tok-livecheck-gone', cnt(out, 'r99.81: live check') === 0, cnt(out, 'r99.81: live check')],
  ['tok-r9981-total', cnt(out, 'r99.81') === 2, cnt(out, 'r99.81') + ' base=' + cnt(base, 'r99.81')],
  ['tok-zllog-shape', cnt(out, 'function zlLog(c, d) {') === 1 && cnt(out, 'var L = __zlDiag.log;') >= 1, cnt(out, 'function zlLog(c, d) {')],
  ['tok-zlissue-parity', cnt(out, 'zlIssue') === cnt(base, 'zlIssue'), cnt(out, 'zlIssue') + ' base=' + cnt(base, 'zlIssue')],
  ['tok-logmax-parity', cnt(out, 'ZL_LOG_MAX') === cnt(base, 'ZL_LOG_MAX'), cnt(out, 'ZL_LOG_MAX') + ' base=' + cnt(base, 'ZL_LOG_MAX')],
  ['tok-zldebug-parity', cnt(out, 'ZL_DEBUG') === cnt(base, 'ZL_DEBUG'), cnt(out, 'ZL_DEBUG') + ' base=' + cnt(base, 'ZL_DEBUG')],
  ['tok-ring-parity', cnt(out, '__zlDiag.log') === cnt(base, '__zlDiag.log'), cnt(out, '__zlDiag.log') + ' base=' + cnt(base, '__zlDiag.log')],
  /* badge + version */
  ['tok-rv-r130', cnt(out, 'rv-r130') === 1, cnt(out, 'rv-r130')],
  ['tok-rv-r129-gone', cnt(out, 'rv-r129') === 0, cnt(out, 'rv-r129')],
  ['tok-ship113', cnt(out, 'zl-ship113') === 1, cnt(out, 'zl-ship113')],
  ['tok-ship112-gone', cnt(out, 'zl-ship112') === 0, cnt(out, 'zl-ship112')],
  /* the r129 shipped state, preserved byte-for-byte */
  ['tok-declEls', cnt(out, 'declEls') === 7, cnt(out, 'declEls')],
  ['tok-pendHit', cnt(out, 'pendHit') === 4, cnt(out, 'pendHit')],
  ['tok-move-log', cnt(out, "fuLog('fu-sclif-move'") === 4, cnt(out, "fuLog('fu-sclif-move'")],
  ['tok-pend-log', cnt(out, "fuLog('fu-sclif-pend'") === 1, cnt(out, "fuLog('fu-sclif-pend'")],
  ['tok-revealwit-log', cnt(out, "fuLog('fu-sclif-reveal'") === 1, cnt(out, "fuLog('fu-sclif-reveal'")],
  ['tok-tid-lookup-1', cnt(out, "querySelector('div[data-container-id=\"' + tid + '\"]')") === 1, cnt(out, "querySelector('div[data-container-id=\"' + tid + '\"]')")],
  ['tok-pet-lookup-gone', cnt(out, "querySelector('div[data-container-id=\"' + pe.t + '\"]')") === 0, cnt(out, "querySelector('div[data-container-id=\"' + pe.t + '\"]')")],
  ['tok-cid-lookup-parity', cnt(out, "querySelector('div[data-container-id=\"' + cid + '\"]')") === cnt(base, "querySelector('div[data-container-id=\"' + cid + '\"]')"), cnt(out, "querySelector('div[data-container-id=\"' + cid + '\"]')") + ' base=' + cnt(base, "querySelector('div[data-container-id=\"' + cid + '\"]')")],
  ['tok-flushpass', cnt(out, '__dwFlushPass') === 3, cnt(out, '__dwFlushPass')],
  ['tok-uflush', cnt(out, 'uflush') === 3, cnt(out, 'uflush')],
  ['tok-ucap', cnt(out, 'ucap') === 10, cnt(out, 'ucap')],
  ['tok-uncn-ucap', cnt(out, '__dwUncN < ucap') === 9, cnt(out, '__dwUncN < ucap')],
  ['tok-uncn25-gone', cnt(out, '__dwUncN < 25') === 0, cnt(out, '__dwUncN < 25')],
  ['tok-pendH-total', cnt(out, '__dwPendH') === 8, cnt(out, '__dwPendH')],
  ['tok-pendD-total', cnt(out, '__dwPendD') === 6, cnt(out, '__dwPendD')],
  ['tok-pendU-total', cnt(out, '__dwPendU') === 4, cnt(out, '__dwPendU')],
  ['tok-plan-total', cnt(out, '__dwPlan') === 11, cnt(out, '__dwPlan')],
  ['tok-logq-total', cnt(out, '__dwLogQ') === 6, cnt(out, '__dwLogQ')],
  ['tok-pj-loop', cnt(out, 'for (var pj = 0; pj < __dwPendH.length; pj++)') === 1, cnt(out, 'for (var pj = 0; pj < __dwPendH.length; pj++)')],
  ['tok-pj2-gone', cnt(out, 'for (var pj2') === 0, cnt(out, 'for (var pj2')],
  ['tok-gcs-total-parity', cnt(out, 'getComputedStyle') === cnt(base, 'getComputedStyle'), cnt(out, 'getComputedStyle') + ' base=' + cnt(base, 'getComputedStyle')],
  ['tok-gbcr-total-parity', cnt(out, 'getBoundingClientRect') === cnt(base, 'getBoundingClientRect'), cnt(out, 'getBoundingClientRect') + ' base=' + cnt(base, 'getBoundingClientRect')],
  ['tok-dwlog-9', cnt(out, "flog('dw-uncollapse'") === 9, cnt(out, "flog('dw-uncollapse'")],
  ['tok-hovbar-parity', cnt(out, 'zl-hovbar') === cnt(base, 'zl-hovbar'), cnt(out, 'zl-hovbar') + ' base=' + cnt(base, 'zl-hovbar')],
  ['tok-ixq', cnt(out, 'Ixq11d') === 3, cnt(out, 'Ixq11d')],
  ['tok-waa', cnt(out, 'WaA7fe') === 2, cnt(out, 'WaA7fe')],
  ['tok-dbd-parity', cnt(out, 'DBd2Wb') === cnt(base, 'DBd2Wb'), cnt(out, 'DBd2Wb') + ' base=' + cnt(base, 'DBd2Wb')],
  ['tok-reveal-log', cnt(out, "'reveal '") === 1, cnt(out, "'reveal '")],
  ['tok-visfix', cnt(out, "['visfix', fe, ftx]") === 1 && cnt(out, "pl0[0] === 'visfix'") === 1 && cnt(out, "'visfix '") === 1, 'plan=' + cnt(out, "['visfix', fe, ftx]") + ' branch=' + cnt(out, "pl0[0] === 'visfix'") + ' log=' + cnt(out, "'visfix '")],
  ['tok-unc-total-parity', cnt(out, '__dwUncollapse') === cnt(base, '__dwUncollapse'), cnt(out, '__dwUncollapse') + ' base=' + cnt(base, '__dwUncollapse')],
  ['tok-unc-typeof', cnt(out, 'typeof __dwUncollapse') === 1, cnt(out, 'typeof __dwUncollapse')],
  ['tok-css-wit', cnt(out, "fuLog('fu-sclif-css'") === 1, cnt(out, "fuLog('fu-sclif-css'")],
  ['tok-cls-wit', cnt(out, "fuLog('fu-sclif-cls'") === 1, cnt(out, "fuLog('fu-sclif-cls'")],
  ['tok-anim-wit', cnt(out, "fuLog('fu-sclif-anim'") === 1, cnt(out, "fuLog('fu-sclif-anim'")],
  ['tok-domvis-wit', cnt(out, "flog('dom-vis'") === 1, cnt(out, "flog('dom-vis'")],
  ['tok-fuSclifTokens', cnt(out, 'function fuSclifTokens') === 1, cnt(out, 'function fuSclifTokens')],
  ['tok-fuSclif-def', cnt(out, 'function fuSclif(') === 1, cnt(out, 'function fuSclif(')],
  ['tok-fuSclRaw-def', cnt(out, 'function fuSclRaw(') === 1, cnt(out, 'function fuSclRaw(')],
  ['tok-fuSclStream-def', cnt(out, 'function fuSclStream(') === 1, cnt(out, 'function fuSclStream(')],
  ['tok-null-gate', cnt(out, 'if (tx === null) return;') === 1, cnt(out, 'if (tx === null) return;')],
  ['tok-getreader-parity', cnt(out, 'getReader') === cnt(base, 'getReader'), cnt(out, 'getReader') + ' base=' + cnt(base, 'getReader')],
  ['tok-textdecoder-parity', cnt(out, 'TextDecoder') === cnt(base, 'TextDecoder'), cnt(out, 'TextDecoder') + ' base=' + cnt(base, 'TextDecoder')],
  ['tok-rtext-parity', cnt(out, 'r.text()') === cnt(base, 'r.text()'), cnt(out, 'r.text()') + ' base=' + cnt(base, 'r.text()')],
  ['tok-fuFresh-parity', cnt(out, 'fuFresh(text)') === cnt(base, 'fuFresh(text)'), cnt(out, 'fuFresh(text)') + ' base=' + cnt(base, 'fuFresh(text)')],
  ['tok-flavor-log', cnt(out, "fuLog('fu-sclif-flavor'") === 1, cnt(out, "fuLog('fu-sclif-flavor'")],
  ['tok-chunk-log', cnt(out, "fuLog('fu-sclif-chunk'") === 1, cnt(out, "fuLog('fu-sclif-chunk'")],
  ['tok-dosbeh', cnt(out, "'x-dos-behavior': 'Embed'") === 2, cnt(out, "'x-dos-behavior': 'Embed'")],
  ['tok-sge', cnt(out, "'x-sg-e': '1'") === 2, cnt(out, "'x-sg-e': '1'")],
  ['tok-footer-scan', cnt(out, "ffLog('fu-footer-scan'") === 1, cnt(out, "ffLog('fu-footer-scan'")],
  ['tok-globe-parity', cnt(out, 'globe') === cnt(base, 'globe'), cnt(out, 'globe') + ' base=' + cnt(base, 'globe')],
  ['tok-itirge-parity', cnt(out, 'ITIRGe') === cnt(base, 'ITIRGe'), cnt(out, 'ITIRGe') + ' base=' + cnt(base, 'ITIRGe')],
];
for (const g of gates) { if (g[1]) console.log('PASS ' + g[0]); else { console.log('FAIL ' + g[0] + ' actual=' + g[2]); failed++; } }

/* note hygiene */
{
  const prose = NOTE.slice(NOTE.indexOf("'") + 1);
  if (prose.indexOf('"') >= 0 || prose.indexOf('`') >= 0 || prose.indexOf("'") >= 0 || prose.indexOf('>') >= 0 || prose.indexOf('<') >= 0 || prose.indexOf('\n') >= 0) { console.log('FAIL note-hygiene'); failed++; }
  else console.log('PASS note-hygiene');
}
/* ---------- vm harness ---------- */
const FOLIF_URL = 'https://www.google.com/async/folif?q=abc&yv=3&async=_fmt:adl,_xsrf:t';
const FOLWR_URL = 'https://www.google.com/async/folwr?srtst=WSRTST&ei=EITHREAD&q=esg&yv=3&vet=v&aep=107&cs=1&sca_esv=81be69c4e42cf301&source=hp&udm=50&stkp=0&ved=2ahUKEwj9VED&vedx=1&async=_fmt:adl,_xsrf:t';
const FOLIF_NOQ = 'https://www.google.com/async/folif?yv=3&async=_fmt:adl,_xsrf:z';
const FOLWR_NOUDM = 'https://www.google.com/async/folwr?srtst=S3&ei=EI3&q=x&yv=3&async=_fmt:adl,_xsrf:z';
function frame(t, d) { return t.length.toString(16) + ';' + t + d.length.toString(16) + ';' + d; }
const PAYLOAD = '<div data-container-id="RVALa5">turn html</div>';
const ADL_BODY = frame('write_to_target_document', PAYLOAD);
const RAW1 = '<div data-container-id="CT1"></div><div eid="CT1"></div><div><div data-target-container-id="CT1"><div data-msei="M1">answer html</div></div></div>';
const RAW2 = '<div data-container-id="DX1"></div><div data-container-id="DX2"></div><div data-container-id="DX3"></div><div data-container-id="DX4"></div><div data-container-id="DX5"></div><div data-container-id="DX6"></div>';
const RAW3 = '<div><div data-target-container-id="RVALa5"><div>r3 turn content</div></div></div>';
const RAW4 = '<style>p::before{content:"<b>"}</style><div data-container-id="CT4"></div><div><div data-target-container-id="CT4"><div>t4</div></div></div>';
const RAW5A = '<div><div data-target-container-id="CT5"><div>early</div></div></div>';
const RAW5B = '<div data-container-id="CT5"></div>';
const RAW6 = '<div data-x="a>b" data-container-id="CT3"></div><div><div data-target-container-id="CT3"><div>t3</div></div></div>';
const RAW7 = '<div data-container-id="CT2"></div>junk text<div><div data-target-container-id="CT2"><div>answer2</div></div></div>trailing text';

function mkNode(tag) {
  const n = {
    tagName: String(tag || 'div').toUpperCase(), nodeType: 1, kids: [], parent: null, attrs: {}, listeners: {}, id: '', className: '', style: {}, scrollHeight: 1058, clientHeight: 625, scrollTop: 0, isConnected: true, disabled: false,
  };
  n.appendChild = function (c) { if (c.parent && c.parent.removeChild) c.parent.removeChild(c); c.parent = n; n.kids.push(c); return c; };
  n.removeChild = function (c) { const i = n.kids.indexOf(c); if (i >= 0) n.kids.splice(i, 1); c.parent = null; return c; };
  n.setAttribute = function (k, v) { n.attrs[k] = String(v); };
  n.getAttribute = function (k) { return Object.prototype.hasOwnProperty.call(n.attrs, k) ? n.attrs[k] : null; };
  n.querySelector = function () { return null; };
  n.querySelectorAll = function () { return []; };
  n.scrollTo = function () {};
  n.closest = function (sel) {
    let nd = n;
    while (nd) {
      if (sel === 'div[data-container-id]' && nd.tagName === 'DIV' && nd.getAttribute && nd.getAttribute('data-container-id')) return nd;
      if (sel === 'section.bzXtMb' && nd.tagName === 'SECTION' && String(n.className || '').indexOf('bzXtMb') >= 0) return nd;
      nd = nd.parentElement;
    }
    return null;
  };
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
function findAttrs(root, attr, val) {
  if (!root) return null;
  if (root.nodeType === 1) {
    if (root.getAttribute && root.getAttribute(attr) === String(val)) return root;
    const c = root.childNodes;
    for (let i = 0; i < c.length; i++) { const r = findAttrs(c[i], attr, val); if (r) return r; }
  }
  return null;
}
function treeText(n, acc) {
  if (!n) return acc;
  if (n.nodeType === 3) return acc + String(n.textContent || '');
  const c = n.childNodes || [];
  for (let i = 0; i < c.length; i++) acc = treeText(c[i], acc);
  return acc;
}
function parseMini(html) {
  const root = mkNode('div');
  const stack = [root];
  function addText(s) { if (s) { const top = stack[stack.length - 1]; const t = { nodeType: 3, textContent: s, parent: top }; top.kids.push(t); } }
  function tagEndAt(s, from) {
    let q = from + 1;
    while (q < s.length) {
      const c = s.charAt(q);
      if (c === '"' || c === "'") { const m = s.indexOf(c, q + 1); if (m < 0) return -1; q = m + 1; continue; }
      if (c === '>') return q;
      q++;
    }
    return -1;
  }
  let i = 0;
  while (i < html.length) {
    const lt = html.indexOf('<', i);
    if (lt < 0) { addText(html.slice(i)); break; }
    if (lt > i) addText(html.slice(i, lt));
    if (html[lt + 1] === '/') {
      const gt = html.indexOf('>', lt);
      if (gt < 0) break;
      if (stack.length > 1) stack.pop();
      i = gt + 1;
    } else {
      const gt = tagEndAt(html, lt);
      if (gt < 0) { addText(html.slice(lt + 1)); break; }
      const tagSrc = html.slice(lt, gt + 1);
      const m = /^<([a-zA-Z]+)((?:\s+[\w-]+="[^"]*")*)\s*>$/.exec(tagSrc);
      if (!m) { i = gt + 1; continue; }
      const nd = mkNode(m[1]);
      const ar = /([a-zA-Z-]+)="([^"]*)"/g;
      let am;
      while ((am = ar.exec(m[2]))) nd.setAttribute(am[1], am[2]);
      stack[stack.length - 1].appendChild(nd);
      stack.push(nd);
      i = gt + 1;
    }
  }
  return root;
}
function chunkify(s, pieces) {
  const out = [];
  let i = 0;
  const step = Math.max(1, Math.ceil(s.length / pieces));
  while (i < s.length) { out.push(s.slice(i, i + step)); i += step; }
  return out;
}

function mkHarness(cfg) {
  cfg = cfg || {};
  const logLines = [];
  const posts = [];
  const reqs = [];
  const reqso = [];
  const clip = [];
  const docL = {};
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
  bodyEl.appendChild(mainHost);
  if (cfg.containers) for (const cid of cfg.containers) bodyEl.appendChild(mkEl({ 'data-container-id': cid }));
  let fBtnA = null, fBtnB = null;
  if (cfg.footerBtn) {
    const fd = mkNode('div');
    fBtnA = mkNode('button');
    fBtnA.setAttribute('aria-label', 'Kopier teksten');
    fBtnA.disabled = true;
    fBtnB = mkNode('button');
    fBtnB.setAttribute('aria-label', 'Del');
    fBtnB.disabled = true;
    fd.appendChild(fBtnA);
    fd.appendChild(fBtnB);
    bodyEl.appendChild(fd);
  }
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
      const mc = /^div\[data-container-id="([^"]*)"\]$/.exec(q);
      if (mc) return findAttrs(htmlEl, 'data-container-id', mc[1]);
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
      if (q === 'button[aria-label], [role=button][aria-label]') return cfg.footerBtn ? [btn, fBtnA, fBtnB] : [];
      return [];
    },
    addEventListener: function (t, f) { (docL[t] = docL[t] || []).push(f); },
    removeEventListener: function () {},
    createElement: function (t) { return mkNode(t); },
    getElementById: function () { return null; },
    getAnimations: function () { return cfg.anims !== undefined ? cfg.anims : [1, 2, 3]; },
    styleSheets: [{ cssRules: { length: 12 } }],
    body: bodyEl,
    documentElement: htmlEl,
    readyState: 'complete',
  };
  const DOMParserMock = function () {
    this.parseFromString = function (html) {
      const root = parseMini(String(html || ''));
      const d = { body: mkNode('body') };
      d.getElementById = function (id) { return findAttrs(root, 'id', id); };
      d.querySelector = function () { return null; };
      d.querySelectorAll = function () { return []; };
      return d;
    };
  };
  function resp(body) {
    const r = {
      status: 200, ok: true,
      headers: { get: function () { return 'text/html'; } },
      text: function () { return Promise.resolve(body); },
      clone: function () { return resp(body); },
    };
    if (!cfg.noReader) {
      const chunks = cfg.chunks !== undefined ? cfg.chunks : chunkify(String(body), 3);
      r.body = {
        getReader: function () {
          let ci = -1;
          return {
            read: function () {
              ci++;
              if (cfg.rejectReader && ci === 1) return Promise.reject(new Error('relay cut'));
              if (ci < chunks.length) return Promise.resolve({ value: chunks[ci], done: false });
              return Promise.resolve({ done: true });
            },
            cancel: function () { return Promise.resolve(); },
          };
        },
      };
    }
    return r;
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
    TextDecoder: function () { this.decode = function (v) { return (v === undefined || v === null) ? '' : String(v); }; },
    setTimeout: function (f) { f(); return 0; },
    setInterval: function (f) { try { f(); } catch (e) {} return 0; },
    clearInterval: function () {},
    requestAnimationFrame: function (f) { f(); return 0; },
    document: doc,
    DOMParser: DOMParserMock,
    Event: function (t) { return { type: t }; },
    navigator: { userAgent: 'mock', sendBeacon: function () { return true; }, clipboard: { writeText: function (t) { clip.push(String(t)); return Promise.resolve(''); } } },
    location: { href: 'https://www.google.com/search?q=esg&udm=50', search: '?q=esg&udm=50', origin: 'https://www.google.com' },
    google: cfg.google || {},
    baseCssUrl: cfg.base !== undefined ? cfg.base : 'https://B',
    console: { log: function () {}, error: function () {} },
    window: null,
  };
  sandbox.window = sandbox;
  /* r129: the mock proves the flush sets the pass flag and the pass clears it */
  sandbox.__dwUncollapse = function () { logLines.push('dw-unc-mock'); if (sandbox.__dwFlushPass) { logLines.push('dw-unc-flush'); sandbox.__dwFlushPass = 0; } };
  sandbox.scrollTo = function () {};
  sandbox.__zlLastPrompt = '';
  const ctx = vm.createContext(sandbox);
  const a0 = out.indexOf('(function fuLane() {');
  const b0 = out.indexOf('})();', a0);
  const blockSrc = out.slice(a0, b0 + 4);
  const c0 = out.indexOf('  /* r123: AI footer shims.');
  const d0 = out.indexOf('})();', out.indexOf('setInterval(fuFooterScan, 2000);'));
  const footerSrc = out.slice(c0, d0 + 4);
  if (a0 < 0 || b0 < 0 || c0 < 0 || d0 < 0) { console.log('BUILDER FAIL: block extract'); process.exit(1); }
  vm.runInContext(blockSrc, ctx);
  vm.runInContext(footerSrc, ctx);
  return {
    sandbox, logLines, posts, reqs, reqso, ta, btn, doc, clip, tonEl, containerHost, htmlEl,
    fBtnA: fBtnA, fBtnB: fBtnB,
    input: function (v) { ta.value = v; ta.dispatchEvent({ type: 'input' }); },
    enter: function () { ta.dispatchEvent({ type: 'keydown', key: 'Enter', preventDefault: function () {} }); },
    has: function (s) { return logLines.some(function (l) { return l.indexOf(s) >= 0; }); },
    reqAt: function (i) { return reqs[i] || ''; },
    findC: function (id) { return findAttrs(htmlEl, 'data-container-id', id); },
    fireClick: function (target) { const ev = { type: 'click', target: target, stopPropagation: function () {}, preventDefault: function () {} }; (docL.click || []).slice().forEach(function (h) { h(ev); }); },
  };
}

const results = [];
function check(name, ok) { if (ok) console.log('PASS mock:' + name); else { console.log('FAIL mock:' + name); failed++; } }
function drain() { return new Promise(function (res) { setImmediate(res); }); }

/* ---------- DW smoke: the strict two-phase uncollapse, phases proven by call order ---------- */
function dwSmoke() {
  const order = [];
  const flogs = [];
  function SNode(name, o) {
    o = o || {};
    const n = {
      name: name, tagName: (o.tag || 'DIV').toUpperCase(), nodeType: 1, kids: [], attrs: {}, __zlU: 0, __zlDup: 0, writes: [], classOps: [],
      textContent: o.text || '', innerText: o.text || '',
      offsetWidth: o.ow !== undefined ? o.ow : 100, scrollHeight: o.sh !== undefined ? o.sh : 50, clientHeight: o.ch !== undefined ? o.ch : 50,
      complete: true, naturalWidth: 120,
      previousElementSibling: null, nextElementSibling: null,
      __cs: o.cs || null,
    };
    n.style = { setProperty: function (k, v) { order.push(name + ':write'); n.writes.push(k + '=' + v); } };
    n.getBoundingClientRect = function () { order.push(name + ':read'); return { width: o.w || 0, height: o.h || 0, top: 0, left: 0, right: o.w || 0, bottom: o.h || 0 }; };
    n.getClientRects = function () { order.push(name + ':cread'); return o.rects === undefined ? true && [{ width: 10, height: 10 }] : (o.rects ? [{ width: 10, height: 10 }] : []); };
    n.closest = function (sel) { if (sel.indexOf('dialog') >= 0 || sel.indexOf('aria-hidden') >= 0) return null; if (sel === '[data-container-id]' || sel === '[data-container-id="main-col"]' || sel === '.CKgc1d' || sel === 'ul.XSq4R') return true; return null; };
    n.getAttribute = function (k) { return Object.prototype.hasOwnProperty.call(n.attrs, k) ? n.attrs[k] : null; };
    n.querySelector = function (q) { if (o.qs && o.qs[q]) return o.qs[q]; return null; };
    n.querySelectorAll = function () { return []; };
    n.matches = function () { return false; };
    Object.defineProperty(n, 'children', { get: function () { return n.kids.slice(); } });
    Object.defineProperty(n, 'childElementCount', { get: function () { return n.kids.length; } });
    Object.defineProperty(n, 'parentElement', { get: function () { return null; } });
    n.classList = {
      add: function (c) { order.push(name + ':cls'); n.classOps.push('add ' + c); },
      remove: function (c) { order.push(name + ':cls'); n.classOps.push('remove ' + c); },
    };
    n.appendChild = function (c) { n.kids.push(c); return c; };
    return n;
  }
  const rootN = SNode('root', {});
  const eU = SNode('eU', { rects: false, cs: { display: 'none', overflowY: 'visible', position: 'static', cssFloat: 'none' }, text: 'this reply holds real content for the unhide lane', ow: 0, sh: 400, ch: 0 });
  const eV = SNode('eV', { rects: true, ow: 100, sh: 50, ch: 50 });
  const eX = SNode('eX', { rects: true, ow: 100, sh: 50, ch: 0, text: 'thirty characters of reply text' });
  const eH = SNode('eH', { rects: true, ow: 100, sh: 50, ch: 0, text: '', qs: { button: { fake: 1 } } });
  rootN.querySelectorAll = function (q) { if (q === 'div,span,section,li,ul,img') return [eU, eV, eX, eH]; return []; };
  const kB = SNode('kB', { w: 200, h: 40 });
  const kC = SNode('kC', { w: 200, h: 40 });
  const kZ = SNode('kZ', { w: 0, h: 0 });
  const hA = SNode('hA', { w: 100, h: 50 }); hA.kids.push(kB);
  const hB = SNode('hB', { w: 1100, h: 0, cs: { display: 'none', overflowY: 'hidden', position: 'static', cssFloat: 'none' } }); hB.kids.push(kZ);
  const hC = SNode('hC', { w: 1100, h: 0 }); hC.kids.push(kC);
  const longSrc = new Array(5001).join('x');
  const im1 = SNode('im1', { tag: 'IMG', rects: true }); im1.attrs.src = longSrc;
  const im2 = SNode('im2', { tag: 'IMG', rects: true }); im2.attrs.src = longSrc;
  const rv1 = SNode('rv1', { rects: true, text: 'revealed reply content text' });
  const rv2 = SNode('rv2', { rects: true, text: '' });
  const span1 = SNode('span1', { tag: 'SPAN', text: 'Failed' });
  const span2 = SNode('span2', { tag: 'SPAN', text: 'Try again' });
  const span3 = SNode('span3', { tag: 'SPAN', text: 'Kopiert' });
  const fwrap = SNode('fwrap', {});
  fwrap.querySelectorAll = function (q) { if (q === 'div,span,button') return [span1, span2, span3]; return []; };
  const docMock = {
    querySelector: function (q) { if (q === '[data-container-id="main-col"]') return rootN; return null; },
    querySelectorAll: function (q) {
      if (q === '[data-target-container-id],[data-container-id]') return [hA, hB, hC];
      if (q === 'img') return [im1, im2];
      if (q === '.Ixq11d') return [rv1, rv2];
      if (q === 'div.DBd2Wb') return [fwrap];
      if (q === '[data-target-container-id]') return [];
      return [];
    },
    getElementById: function () { return null; },
    createElement: function (t) { return SNode('mk' + t, {}); },
    body: {}, head: { appendChild: function () {} },
  };
  const sb = {
    document: docMock,
    getComputedStyle: function (el) { return el.__cs || { display: 'block', overflowY: 'visible', position: 'static', cssFloat: 'none' }; },
    flog: function (c, d) { flogs.push(c + ' ' + (d === undefined ? '' : d)); },
    lbx: function () { return false; },
    __dwName: function () { return 'X'; },
    Math: Math, String: String, Array: Array, Object: Object,
    setTimeout: function () { return 0; }, clearTimeout: function () {},
  };
  sb.window = sb;
  const ctx = vm.createContext(sb);
  const dwStart = out.indexOf('  var __dwUncN = 0;');
  const dwEnd = out.indexOf('\n  /* r99.73 diag', dwStart);
  if (dwStart < 0 || dwEnd < 0) { console.log('BUILDER FAIL: dw extract anchors'); process.exit(1); }
  const dwSrc = out.slice(dwStart, dwEnd);
  if (dwSrc.indexOf('__dwPendH') < 0 || dwSrc.indexOf('__dwPlan') < 0 || dwSrc.indexOf('uflush') < 0) { console.log('BUILDER FAIL: dw extract content'); process.exit(1); }
  vm.runInContext(dwSrc, ctx);
  if (typeof sb.__dwUncollapse !== 'function') { console.log('BUILDER FAIL: dw eval'); process.exit(1); }
  sb.__dwUncollapse();
  /* two-phase: every read precedes the first write, except exactly one deferred post-write log read */
  const readIdx = [], writeIdx = [];
  order.forEach(function (e, i) { if (/:read$/.test(e) || /:cread$/.test(e)) readIdx.push(i); if (/:write$/.test(e)) writeIdx.push(i); });
  if (!writeIdx.length) { check('DW-two-phase', false); return; }
  const firstWrite = Math.min.apply(null, writeIdx), lastWrite = Math.max.apply(null, writeIdx);
  const preReads = readIdx.filter(function (i) { return i < firstWrite; });
  const postReads = readIdx.filter(function (i) { return i > lastWrite; });
  check('DW-two-phase', preReads.length > 0 && Math.max.apply(null, preReads) < firstWrite && postReads.length === 1 && postReads[0] > lastWrite);
  check('DW-post-read-is-deferred-expand-log', postReads.length === 1 && order[postReads[0]] === 'eX:read');
  /* hosts: healthy untouched, collapsed expanded, descendants force-opened */
  check('DW-healthy-untouched', hA.writes.length === 0 && hA.__zlU === 0 && kB.writes.length === 0);
  check('DW-collapsed-expanded', hB.writes.length >= 4 && hC.writes.length >= 4 && hB.__zlU === 1 && hC.__zlU === 1);
  check('DW-descendant-opened', kZ.writes.length >= 4 && kZ.__zlU === 1 && kC.writes.length === 0);
  /* unhide + expand + hovbar */
  check('DW-unhide-applied', eU.writes.some(function (w) { return w.indexOf('display=block') === 0; }) && eU.__zlU === 1);
  check('DW-healthy-elem-untouched', eV.writes.length === 0 && eV.__zlU === 0);
  check('DW-expand-applied', eX.writes.some(function (w) { return w.indexOf('width=auto') === 0; }) && eX.__zlU === 1);
  check('DW-hovbar-applied', eH.classOps.indexOf('add zl-hovbar') >= 0 && eH.__zlU === 1);
  /* dupimg */
  check('DW-dupimg-hidden', im2.writes.some(function (w) { return w.indexOf('display=none') === 0; }) && im2.__zlDup === 1 && im1.writes.length === 0 && im1.__zlDup === 0);
  /* reveal */
  check('DW-reveal-swap', rv1.classOps.indexOf('remove Ixq11d') >= 0 && rv1.classOps.indexOf('add WaA7fe') >= 0 && rv1.__zlU === 1 && rv2.classOps.length === 0 && rv2.__zlU === 0);
  /* visfix */
  check('DW-visfix', span1.writes.some(function (w) { return w.indexOf('display=none') === 0; }) && span2.writes.some(function (w) { return w.indexOf('display=none') === 0; }) && span3.writes.length === 0 && span1.__zlU === 1 && span2.__zlU === 1);
  /* logs */
  check('DW-flogs', flogs.some(function (l) { return l.indexOf('host-expand') >= 0; }) && flogs.some(function (l) { return l.indexOf('unhide ') >= 0; }) && flogs.some(function (l) { return l.indexOf('hover-toolbar') >= 0; }) && flogs.some(function (l) { return l.indexOf('dup-img hidden') >= 0; }) && flogs.some(function (l) { return l.indexOf('reveal ') >= 0; }) && flogs.some(function (l) { return l.indexOf('visfix ') >= 0 && l.indexOf('hid=failed') >= 0; }) && flogs.some(function (l) { return l.indexOf('visfix ') >= 0 && l.indexOf('hid=try again') >= 0; }) && flogs.some(function (l) { return l.indexOf('scrollH=') >= 0; }) && flogs.some(function (l) { return l.indexOf('dw-after') >= 0; }));
}

/* ---------- E smoke: the dom-vis witness captures the parent chain ---------- */
function eSmoke() {
  const eflogs = [];
  const p1 = { tagName: 'DIV', nodeType: 1, attrs: { class: 'p1' }, getAttribute: function (k) { return this.attrs[k] || null; }, parentElement: null };
  const p2 = { tagName: 'SPAN', nodeType: 1, attrs: { class: 'p2' }, getAttribute: function (k) { return this.attrs[k] || null; }, parentElement: p1 };
  const p3 = { tagName: 'DIV', nodeType: 1, attrs: { class: 'p3' }, getAttribute: function (k) { return this.attrs[k] || null; }, parentElement: p2 };
  const EN = { tagName: 'DIV', nodeType: 1, textContent: 'Try again', innerText: 'Try again', attrs: { class: 'xYz' }, getAttribute: function (k) { return this.attrs[k] || null; }, parentElement: p3 };
  const eDoc = {
    body: { innerText: 'Failed Try again' },
    querySelectorAll: function (q) {
      if (q === 'img[src^="blob:"],img[src^="data:"]') return [];
      if (q === 'div,span,button') return [EN];
      return [];
    },
  };
  const sb = {
    document: eDoc,
    flog: function (c, d) { eflogs.push(c + ' ' + (d === undefined ? '' : d)); },
    setInterval: function (f) { try { f(); } catch (e) {} return 0; },
    Math: Math, String: String, Array: Array, Object: Object,
  };
  sb.window = sb;
  const ctx = vm.createContext(sb);
  const es = out.indexOf("  var zlLastVis = '';");
  const ee = out.indexOf('}, 3000);', es) + '}, 3000);'.length;
  if (es < 0 || ee <= es) { console.log('BUILDER FAIL: E extract anchors'); process.exit(1); }
  const eSrc = out.slice(es, ee);
  if (eSrc.indexOf("flog('dom-vis'") < 0) { console.log('BUILDER FAIL: E extract content'); process.exit(1); }
  vm.runInContext(eSrc, ctx);
  check('E-dom-key', eflogs.some(function (l) { return l.indexOf('dom imgs=') === 0 && l.indexOf('vis=Failed|Try again') >= 0; }));
  check('E-dom-vis-chain', eflogs.some(function (l) { return l.indexOf('dom-vis chain ') === 0 && l.indexOf('DIV.xYz') >= 0 && l.indexOf('SPAN.p2') >= 0; }));
}

async function main() {
  /* A: r122 folif harvest lane intact, no tokens -> missing log -> fuScl */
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
  check('A-anim-probe', A.has('fu-anim anims=3'));

  /* B: nothing harvested, no tokens -> fresh post */
  const B = mkHarness({ thread: true });
  B.input('gg');
  B.enter();
  await drain(); await drain();
  check('B-posted', B.posts.length === 1 && B.posts[0] && B.posts[0].u === 'https://www.google.com/search?q=gg&udm=50');
  check('B-no-scl', !B.has('fu-scl q='));
  check('B-no-sclif-attempt', B.reqs.length === 0);

  /* H: full adl sclif success (through the stream), exact composed url, twice */
  const H = mkHarness({ thread: true, srtst: true, elrc: true, mstk: true, rkx: true });
  await H.sandbox.fetch(FOLWR_URL, {});
  await drain();
  H.input('ws');
  H.enter();
  await drain(); await drain(); await drain(); await drain();
  const WANT_URL = 'https://www.google.com/async/folif?srtst=AHP7uf7TEST%3A1795905443600&ei=EITHREAD&yv=3&aep=107&cs=1&sca_esv=81be69c4e42cf301&source=hp&udm=50&stkp=0&csuir=0&elrc=ELRCB64&mstk=MSTKB64&q=ws&ved=2ahUKEwj9VED&async=_fmt:adl,_snbasecss:https%3A%2F%2FB,_xsrf:t';
  check('H-url-exact', H.reqAt(1) === WANT_URL);
  check('H-headers', (H.reqso[1] || {}).headers && H.reqso[1].headers['x-dos-behavior'] === 'Embed' && H.reqso[1].headers['x-sg-e'] === '1');
  check('H-ok', H.has('fu-sclif ok'));
  check('H-no-post', H.posts.length === 0);
  check('H-ta-cleared', H.ta.value === '');
  H.input('ws2');
  H.enter();
  await drain(); await drain(); await drain(); await drain();
  check('H-second-url', H.reqAt(2).indexOf('q=ws2') >= 0 && H.reqAt(2).indexOf('srtst=AHP7uf7TEST%3A1795905443600') >= 0);
  check('H-two-ok', (function () { let n = 0; for (const l of H.logLines) if (l.indexOf('fu-sclif ok') >= 0) n++; return n === 2; })());

  /* H2: DOM sources win over the wire; garc xsrf beats google.xsrf; basecss omitted when absent */
  const H2 = mkHarness({ thread: true, srtst: true, srtstVal: 'SRXDOM', aelrc: true, garc: true, mstk: true, base: '', google: { kEI: 'KEI1', xsrf: { h2BS7e: 'GXSRF' } } });
  await H2.sandbox.fetch(FOLWR_URL, {});
  await drain();
  H2.input('yo');
  H2.enter();
  await drain(); await drain(); await drain(); await drain();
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

  /* K: non-adl, non-html body -> fallback fresh (streamed flavor 2) */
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
  await drain(); await drain(); await drain(); await drain();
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

  /* O: wrong-flavor harvests rejected */
  const O = mkHarness({ thread: true });
  await O.sandbox.fetch(FOLIF_NOQ, {});
  await O.sandbox.fetch(FOLWR_NOUDM, {});
  await drain(); await drain();
  check('O-wrong-flavor-rejected', (function () { let n = 0; for (const l of O.logLines) if (l.indexOf('fu-folif') >= 0) n++; return n === 0; })());

  /* R1: streamed raw turn body -> turn-scoped move witnesses, flush witnesses, flush flag proven */
  const R1 = mkHarness({ thread: true, srtst: true, elrc: true, mstk: true, folifBody: RAW1 });
  await R1.sandbox.fetch(FOLWR_URL, {});
  await drain();
  R1.input('ws');
  R1.enter();
  await drain(); await drain(); await drain(); await drain();
  check('R1-flavor', R1.has('fu-sclif-flavor raw streaming'));
  check('R1-no-adlerr', !R1.has('adl-err'));
  check('R1-chunk-log', R1.has('fu-sclif-chunk n=1'));
  check('R1-raw-ok', R1.has('ok raw put=') && R1.posts.length === 0 && R1.ta.value === '');
  const ct1 = R1.findC('CT1');
  check('R1-container', !!ct1 && treeText(ct1, '').indexOf('answer html') >= 0);
  check('R1-move-decl-witness', R1.has('fu-sclif-move t=CT1 dst=decl kids=1'));
  check('R1-pend-witness', R1.has('fu-sclif-pend pend=0 resolved=0 host=0'));
  check('R1-reveal-witness', R1.has('fu-sclif-reveal ixq=0 waa=0'));
  check('R1-unc-at-flush', R1.has('dw-unc-mock'));
  check('R1-flush-flag-proven', R1.has('dw-unc-flush') && R1.sandbox.__dwFlushPass === 0);
  check('R1-css-wit', R1.has('fu-sclif-css sheets=1 lastrules=12'));
  check('R1-cls-wit', R1.has('fu-sclif-cls first=DIV.|'));
  check('R1-anim-wit', R1.has('fu-sclif-anim anims=3'));

  /* S1: mid-tag chunk splits -> same end state */
  const S1 = mkHarness({ thread: true, srtst: true, elrc: true, mstk: true, folifBody: RAW1, chunks: [RAW1.slice(0, 41), RAW1.slice(41, 58), RAW1.slice(58)] });
  await S1.sandbox.fetch(FOLWR_URL, {});
  await drain();
  S1.input('ws');
  S1.enter();
  await drain(); await drain(); await drain(); await drain();
  const ct1b = S1.findC('CT1');
  check('S1-split-ok', S1.has('ok raw put=') && S1.posts.length === 0 && !!ct1b && treeText(ct1b, '').indexOf('answer html') >= 0);

  /* S2: stray text between elements is dropped, elements still land */
  const S2 = mkHarness({ thread: true, srtst: true, elrc: true, mstk: true, folifBody: RAW7 });
  await S2.sandbox.fetch(FOLWR_URL, {});
  await drain();
  S2.input('gg');
  S2.enter();
  await drain(); await drain(); await drain(); await drain();
  const ct2 = S2.findC('CT2');
  check('S2-stray-text', S2.has('ok raw put=') && !!ct2 && treeText(ct2, '').indexOf('answer2') >= 0 && S2.posts.length === 0);

  /* S3: quoted angle-bracket inside an attribute must not truncate the tag */
  const S3h = mkHarness({ thread: true, srtst: true, elrc: true, mstk: true, folifBody: RAW6 });
  await S3h.sandbox.fetch(FOLWR_URL, {});
  await drain();
  S3h.input('gg');
  S3h.enter();
  await drain(); await drain(); await drain(); await drain();
  const ct3 = S3h.findC('CT3');
  check('S3-quote-gt', S3h.has('ok raw put=') && !!ct3 && treeText(ct3, '').indexOf('t3') >= 0);

  /* S4: style element with angle brackets in content ends at the real close */
  const S4 = mkHarness({ thread: true, srtst: true, elrc: true, mstk: true, folifBody: RAW4, chunks: [RAW4.slice(0, 37), RAW4.slice(37)] });
  await S4.sandbox.fetch(FOLWR_URL, {});
  await drain();
  S4.input('gg');
  S4.enter();
  await drain(); await drain(); await drain(); await drain();
  const ct4 = S4.findC('CT4');
  const styleInHost = (S4.tonEl.kids || []).some(function (k) { return k.tagName === 'STYLE'; });
  check('S4-rawtext-style', S4.has('ok raw put=') && !!ct4 && treeText(ct4, '').indexOf('t4') >= 0 && styleInHost);

  /* S5: target arrives before its decl -> pend queue resolves turn-scoped at flush */
  const S5 = mkHarness({ thread: true, srtst: true, elrc: true, mstk: true, folifBody: RAW5A + RAW5B, chunks: [RAW5A, RAW5B] });
  await S5.sandbox.fetch(FOLWR_URL, {});
  await drain();
  S5.input('gg');
  S5.enter();
  await drain(); await drain(); await drain(); await drain();
  const ct5 = S5.findC('CT5');
  check('S5-pending-decl', S5.has('ok raw put=') && !!ct5 && treeText(ct5, '').indexOf('early') >= 0 && S5.posts.length === 0);
  check('S5-move-pend-witness', S5.has('fu-sclif-move t=CT5 dst=pend') && S5.has('pend t=CT5 dst=decl'));
  check('S5-pend-witness', S5.has('fu-sclif-pend pend=1 resolved=1 host=0'));

  /* S6: reader rejects mid-stream -> stream err -> fresh fallback */
  const S6 = mkHarness({ thread: true, srtst: true, elrc: true, mstk: true, folifBody: RAW1, rejectReader: true });
  await S6.sandbox.fetch(FOLWR_URL, {});
  await drain();
  S6.input('gg');
  S6.enter();
  await drain(); await drain(); await drain(); await drain();
  check('S6-stream-err-fresh', S6.has('fu-sclif-err stream relay cut') && S6.posts.length === 1);

  /* S7: stream cut mid-tag at the end -> best-effort flush, no hang */
  const S7 = mkHarness({ thread: true, srtst: true, elrc: true, mstk: true, folifBody: RAW1.slice(0, 60), chunks: [RAW1.slice(0, 60)] });
  await S7.sandbox.fetch(FOLWR_URL, {});
  await drain();
  S7.input('gg');
  S7.enter();
  await drain(); await drain(); await drain(); await drain();
  check('S7-incomplete-tail', S7.has('fu-sclif-raw') && S7.posts.length <= 1);

  /* R2: boot-size re-render shape (6 decls of existing containers) -> refused, fresh */
  const R2 = mkHarness({ thread: true, srtst: true, elrc: true, mstk: true, folifBody: RAW2, containers: ['DX1', 'DX2', 'DX3', 'DX4', 'DX5', 'DX6'] });
  await R2.sandbox.fetch(FOLWR_URL, {});
  await drain();
  R2.input('gg');
  R2.enter();
  await drain(); await drain(); await drain(); await drain();
  check('R2-rerender-refused', R2.has('rerender shape') && R2.posts.length === 1 && !R2.has('ok raw'));

  /* R3: cross-turn target (container exists but the body does not declare it) -> pend -> thread host, stacks under the boot answer */
  const R3 = mkHarness({ thread: true, srtst: true, elrc: true, mstk: true, folifBody: RAW3 });
  await R3.sandbox.fetch(FOLWR_URL, {});
  await drain();
  R3.input('gg');
  R3.enter();
  await drain(); await drain(); await drain(); await drain();
  check('R3-raw-ok', R3.has('ok raw put=1') && R3.posts.length === 0);
  check('R3-shape', R3.has('frags=1 put=1 hosts=0'));
  check('R3-move-pend-witness', R3.has('fu-sclif-move t=RVALa5 dst=pend'));
  check('R3-pend-host-witness', R3.has('pend t=RVALa5 dst=host'));
  check('R3-pend-witness', R3.has('fu-sclif-pend pend=1 resolved=0 host=1'));
  check('R3-content-in-thread-host', treeText(R3.tonEl, '').indexOf('r3 turn content') >= 0 && treeText(R3.containerHost, '').indexOf('r3 turn content') < 0);

  /* S8: readerless response -> r.text() fallback -> raw route intact, turn-scoped */
  const S8 = mkHarness({ thread: true, srtst: true, elrc: true, mstk: true, folifBody: RAW1, noReader: true });
  await S8.sandbox.fetch(FOLWR_URL, {});
  await drain();
  S8.input('gg');
  S8.enter();
  await drain(); await drain(); await drain(); await drain();
  const ct1c = S8.findC('CT1');
  check('S8-r126-fallback', S8.has('adl-err') && S8.has('ok raw put=') && !!ct1c && treeText(ct1c, '').indexOf('answer html') >= 0 && S8.posts.length === 0);

  /* F1: footer scan witness + delegated click + disabled cleared + clipboard */
  const F1 = mkHarness({ thread: true, footerBtn: true });
  await drain();
  check('F1-scan', F1.has('fu-footer-scan found=2'));
  check('F1-enable', F1.fBtnA && F1.fBtnA.disabled === false && F1.has('fu-footer-enable'));
  F1.fireClick(F1.fBtnA);
  await drain();
  check('F1-click-copy', F1.has('fu-footer-click') && F1.clip.length >= 1 && F1.clip[0] === '');
  F1.fireClick(F1.fBtnB);
  await drain();
  check('F1-click-share', F1.clip.length >= 2 && F1.clip[1] === 'https://www.google.com/search?q=esg&udm=50');

  /* DW smoke: strict two-phase on the rewritten uncollapse pass */
  dwSmoke();

  /* E smoke: dom-vis chain capture */
  eSmoke();

  if (failed) { console.log('BUILDER FAIL: ' + failed + ' gate(s) failed'); process.exit(1); }
  fs.writeFileSync(OUT, out);
  console.log('ALL GATES GREEN');
  console.log('WROTE ' + OUT + ' md5=' + md5(out) + ' bytes=' + Buffer.byteLength(out));
}
main().catch(function (e) { console.log('BUILDER FAIL: ' + (e && e.stack || e)); process.exit(1); });
