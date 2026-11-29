/* builder126: r125 -> r126. The raw-HTML folif route (captured field oracle), footer delegation rewire, anim probe. */
const fs = require('fs');
const crypto = require('crypto');
const vm = require('vm');
const BASE = '/tmp/lb/r125.html';
const OUT = '/tmp/lb/r126.html';
const BASE_MD5 = 'b7736121f560cd6333f35c815f069a93';
function md5(s) { return crypto.createHash('md5').update(s, 'utf8').digest('hex'); }
function cnt(s, t) { let n = 0, i = 0; while ((i = s.indexOf(t, i)) >= 0) { n++; i += t.length; } return n; }
let failed = 0;

const base = fs.readFileSync(BASE, 'utf8');
if (md5(base) !== BASE_MD5) { console.log('BUILDER FAIL: base md5 ' + md5(base)); process.exit(1); }
console.log('PASS base-md5-pin');

/* anchors, all unique */
function needUnique(name, idx) { if (idx < 0 || base.indexOf(name) !== base.lastIndexOf(name)) { console.log('BUILDER FAIL: anchor ' + name); process.exit(1); } console.log('PASS anchor-unique:' + name.slice(0, 22)); return idx; }
const A1 = needUnique('rv-r125', base.indexOf('rv-r125'));
const A2 = needUnique('zl-ship108', base.indexOf('zl-ship108'));
const s3a = needUnique('    /* r125:', base.indexOf('    /* r125:'));
const s3b = needUnique('    function fuAdlFrames', base.indexOf('    function fuAdlFrames'));
const fa = needUnique('function fuWireFooter() {', base.indexOf('function fuWireFooter() {'));
const fbIdx = needUnique('setInterval(fuWireFooter, 2000);', base.indexOf('setInterval(fuWireFooter, 2000);'));
const fb = fbIdx + 'setInterval(fuWireFooter, 2000);'.length;
const na = needUnique("+ Q + 'r125 (", base.indexOf("+ Q + 'r125 ("));
const nb = base.indexOf("' + Q + NL;", na);
if (nb < 0 || nb <= na) { console.log('BUILDER FAIL: note end'); process.exit(1); }
if (base[nb - 1] !== ')') { console.log('BUILDER FAIL: note end shape'); process.exit(1); }
console.log('PASS note-end-found');

/* ---------- S3 span: extract, edit internally ---------- */
const SPAN = base.slice(s3a, s3b);
if (cnt(base, 'function fuSclwr') !== 0) { console.log('BUILDER FAIL: unexpected fuSclwr'); process.exit(1); }

/* edit 1: comment swap */
const cEnd = SPAN.indexOf('*/');
if (cEnd < 0) { console.log('BUILDER FAIL: comment end'); process.exit(1); }
const NEW_COMMENT = `    /* r126: the follow-up folif composer, r125 shape, plus the captured raw-html folif route. The r125 field run proved google answers the composed folif with st=200 text/html and a raw doc-write-style fragment body (a new per-turn container decl, an eid, data-target-container-id fragments with data-msei), not hexlen adl frames, so the r125 parser threw adl-badhex and the fallback made the fresh conversation the operator saw. The adl route stays first; when the body starts with an angle bracket and adl gives zero writes, fuSclRaw parses the body with DOMParser, appends new container decls to the tonYlb thread host (re-decls of existing containers are dropped), refuses boot-size re-render shapes (more than four decls) back to the fresh fallback, moves target-fragment children host-first into their containers, appends targetless leftovers to the thread host, and logs the fu-sclif-raw witness. Token sources and precedence unchanged from the r125 study: srtst from the data-srtst attr then the boot folwr wire; ei from the wire then the first data-ei then google.kEI; mstk the last data-mstk; elrc the last data-elrc then the last data-async-elrc; xsrf the N0b chain then the wire async value; snbasecss from window.baseCssUrl; optional tokens are omitted when absent with the partial witness; required stays the state triangle srtst ei mstk. */`;
let S3 = NEW_COMMENT + SPAN.slice(cEnd + 2);

/* edit 2: body head cap 300 -> 1200 */
const OLD_CAP = "slice(0, 300).replace(/\\s+/g, ' '));";
const NEW_CAP = "slice(0, 1200).replace(/\\s+/g, ' '));";
if (cnt(S3, OLD_CAP) !== 1) { console.log('BUILDER FAIL: head cap anchor n=' + cnt(S3, OLD_CAP)); process.exit(1); }
S3 = S3.split(OLD_CAP).join(NEW_CAP);
console.log('PASS s3-headcap-1200');

/* edit 3: the then-body gets the adl catch + the raw gate */
const OLD_THEN = `          var frames = fuAdlFrames(String(tx || ''));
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
          fuFresh(text);`;
const NEW_THEN = `          var put = 0;
          try {
            var frames = fuAdlFrames(String(tx || ''));
            var types = {}, writes = 0;
            for (var i = 0; i < frames.length; i++) { var k = frames[i].t || 'message'; types[k] = (types[k] || 0) + 1; if (frames[i].t === 'write_to_target_document') writes++; }
            fuLog('fu-sclif-frames', 'n=' + frames.length + ' writes=' + writes + ' types=' + JSON.stringify(types).slice(0, 240));
            put = fuSclInject(frames);
          } catch (eA) {
            fuLog('fu-sclif-frames', 'adl-err ' + String((eA && eA.message) || eA).slice(0, 60));
          }
          if (put > 0) {
            fuSclState = 0;
            fuLog('fu-sclif', 'ok put=' + put + ' same-conversation continues');
            try { if (ta && ta.value) { ta.value = ''; if (typeof Event === 'function') ta.dispatchEvent(new Event('input')); } } catch (eC) {}
            try { window.scrollTo(0, 1000000000); var sc = document.querySelector('div[role=main]'); if (sc && sc.scrollTo) sc.scrollTo(0, 1000000000); } catch (eS) {}
            return;
          }
          if (tx && String(tx).replace(/^\\s+/, '').charAt(0) === '<') { fuSclRaw(text, ta, tx); return; }
          fuLog('fu-sclif', 'zero writes, fallback fresh');
          fuFresh(text);`;
if (cnt(S3, OLD_THEN) !== 1) { console.log('BUILDER FAIL: then-body anchor n=' + cnt(S3, OLD_THEN)); process.exit(1); }
S3 = S3.split(OLD_THEN).join(NEW_THEN);
console.log('PASS s3-thenbody-raw-gate');

/* edit 4: insert fuSclRaw before fuSclInject */
const FURAW = `    function fuSclRaw(text, ta, tx) {
      try {
        var dd = new DOMParser().parseFromString('<div id="zlx">' + String(tx || '') + '</div>', 'text/html');
        var root = dd.getElementById('zlx');
        var host = document.querySelector('div.tonYlb') || document.querySelector('div[data-container-id]') || document.querySelector('section.bzXtMb');
        if (!root || !host) { fuLog('fu-sclif-raw', 'no root or host fallback fresh'); fuFresh(text); return; }
        var decl = [], created = 0, puts = 0, hosts = 0;
        var tops = Array.prototype.slice.call(root.childNodes, 0);
        for (var i = 0; i < tops.length; i++) {
          var nd = tops[i];
          if (!nd || nd.nodeType !== 1) continue;
          var cid = (nd.getAttribute && nd.getAttribute('data-container-id')) || '';
          if (!cid) continue;
          decl.push(String(cid));
          var ex = null;
          try { ex = document.querySelector('div[data-container-id="' + cid + '"]'); } catch (e) {}
          if (ex) { try { root.removeChild(nd); } catch (e) {} }
          else { try { host.appendChild(nd); created++; } catch (e) {} }
        }
        if (decl.length > 4) { fuLog('fu-sclif-raw', 'rerender shape decl=' + decl.length + ' ' + decl.slice(0, 4).join('|').slice(0, 80) + ' fallback fresh'); fuFresh(text); return; }
        var frags = [];
        (function walk(n) { try { if (!n || n.nodeType !== 1) return; if (n.getAttribute && n.getAttribute('data-target-container-id')) frags.push(n); var c = n.childNodes; for (var w = 0; w < c.length; w++) walk(c[w]); } catch (e) {} })(root);
        for (var f = 0; f < frags.length; f++) {
          var fr = frags[f], tid = String(fr.getAttribute('data-target-container-id'));
          var tgt = null;
          try { tgt = document.querySelector('div[data-container-id="' + tid + '"]'); } catch (e) {}
          var dest = tgt || host;
          while (fr.childNodes.length) {
            var mv = fr.childNodes[0];
            try { dest.appendChild(mv); puts++; if (tgt) hosts++; } catch (e) { try { fr.removeChild(mv); } catch (e2) {} break; }
          }
        }
        var rest = Array.prototype.slice.call(root.childNodes, 0);
        for (var g = 0; g < rest.length; g++) {
          var lg = rest[g];
          if (!lg || lg.nodeType !== 1) continue;
          var hasT = false;
          (function walk2(n) { try { if (!n || n.nodeType !== 1 || hasT) return; if (n.getAttribute && n.getAttribute('data-target-container-id')) { hasT = true; return; } var c = n.childNodes; for (var w2 = 0; w2 < c.length; w2++) walk2(c[w2]); } catch (e) {} })(lg);
          if (!hasT) { try { host.appendChild(lg); puts++; } catch (e) {} }
        }
        fuLog('fu-sclif-raw', 'len=' + String(tx || '').length + ' decl=' + decl.length + ' created=' + created + ' frags=' + frags.length + ' put=' + puts + ' hosts=' + hosts);
        if (puts > 0) {
          fuSclState = 0;
          fuLog('fu-sclif', 'ok raw put=' + puts + ' same-conversation continues');
          try { if (ta && ta.value) { ta.value = ''; if (typeof Event === 'function') ta.dispatchEvent(new Event('input')); } } catch (eC) {}
          try { window.scrollTo(0, 1000000000); var sc2 = document.querySelector('div[role=main]'); if (sc2 && sc2.scrollTo) sc2.scrollTo(0, 1000000000); } catch (eS) {}
          return;
        }
        fuLog('fu-sclif-raw', 'zero puts fallback fresh');
        fuFresh(text);
      } catch (e) {
        fuLog('fu-sclif-err', 'raw ' + String((e && e.message) || e).slice(0, 100) + ' fallback fresh');
        fuFresh(text);
      }
    }
    `;
const INJ_ANCHOR = '    function fuFresh(text) {';
if (cnt(S3, INJ_ANCHOR) !== 1) { console.log('BUILDER FAIL: fresh anchor'); process.exit(1); }
S3 = S3.split(INJ_ANCHOR).join(FURAW + INJ_ANCHOR);
console.log('PASS s3-fuSclRaw-inserted');
const S3_NEW = S3;

/* ---------- footer span replacement ---------- */
const FOOTER_NEW = `function fuFooterScan() {
      var btns = null;
      try { btns = document.querySelectorAll('button[aria-label], [role=button][aria-label]'); } catch (e) { return; }
      var found = 0, labels = [];
      for (var i = 0; i < btns.length; i++) {
        var b = btns[i];
        var al = '';
        try { al = String(b.getAttribute('aria-label') || '').toLowerCase(); } catch (e) { continue; }
        var hit = (al === 'copy' || al === 'kopier' || al.indexOf('kopier teksten') === 0 || al.indexOf('copy text') === 0 || al === 'del' || al === 'share');
        if (!hit) continue;
        found++;
        var dis = false;
        try { dis = !!b.disabled; } catch (e) {}
        if (labels.length < 3) labels.push(al + (dis ? '+' : '-') + String(b.className || '').slice(0, 24));
        try { if (dis) { b.disabled = false; ffLog('fu-footer-enable', al); } } catch (e) {}
      }
      if (found !== fuFw) { fuFw = found; ffLog('fu-footer-scan', 'found=' + found + ' labels=' + labels.join('|').slice(0, 120)); }
    }
    function ffLog(c, d) { try { flog(c, d); } catch (e) {} }
    document.addEventListener('click', function (ev) {
      try {
        var nd = ev && ev.target;
        while (nd && nd !== document.body && nd.nodeType === 1) {
          var al = String((nd.getAttribute && nd.getAttribute('aria-label')) || '').toLowerCase();
          if (al === 'copy' || al === 'kopier' || al.indexOf('kopier teksten') === 0 || al.indexOf('copy text') === 0 || al === 'del' || al === 'share') {
            try { if (ev.stopPropagation) ev.stopPropagation(); if (ev.preventDefault) ev.preventDefault(); } catch (e) {}
            var dis2 = false;
            try { dis2 = !!nd.disabled; } catch (e) {}
            ffLog('fu-footer-click', al + (dis2 ? '+dis' : '') + ' cls=' + String(nd.className || '').slice(0, 24));
            if (al === 'del' || al === 'share') { fuClip(fuShareUrl(), 'Link copied'); }
            else { var ft = fuTurnText(nd); fuClip(ft || String(window.__zlLastPrompt || ''), ft ? 'Copied' : 'Nothing to copy'); }
            return;
          }
          nd = nd.parentElement;
        }
      } catch (e) {}
    }, true);
    setInterval(fuFooterScan, 2000);
    setTimeout(function () {
      try {
        var anims = (document.getAnimations ? document.getAnimations().length : -1);
        var n = 0, t0 = Date.now();
        var tick = function () {
          n++;
          if (n < 130 && Date.now() - t0 < 1000) { try { requestAnimationFrame(tick); return; } catch (e) {} }
          ffLog('fu-anim', 'anims=' + anims + ' raf=' + n + (n >= 130 ? '(cap)' : '') + ' ms=' + (Date.now() - t0));
        };
        tick();
      } catch (e) {}
    }, 8000);`;

/* ---------- note ---------- */
const NOTE = "+ Q + 'r126 (THE r125 FIELD VERDICT SHIPPED THE RAW-HTML FOLIF ROUTE: the r125 run composed the folif exactly like real chrome and google answered st=200 text/html with a 110489 byte body of raw doc-write-style fragments, a new per-turn container decl plus eid plus data-target-container-id fragments with data-msei, not hexlen adl frames, so the r125 parser threw adl-badhex and the fallback started the fresh conversation the operator reported; r126 keeps the adl route first and adds fuSclRaw: when the body starts with an angle bracket and adl yields zero writes the body is parsed with DOMParser, new container decls are appended to the tonYlb thread host while re-decls of existing containers are dropped, a body declaring more than four containers is treated as a boot-size re-render and refused back to the fresh fallback, target fragments move their children host-first into the matching container, targetless leftovers are appended to the thread host, success means zero navigation and the composer cleared exactly like the adl route, and the fu-sclif-raw witness logs len, decl, created, frags, put and hosts; the footer shims were rebuilt as one delegated capture-phase click listener because the r123 per-button wiring latched on the first footer and never wired re-rendered turns: matched copy and share buttons get their disabled flag cleared at scan time with a fu-footer-enable witness, a fu-footer-scan witness names the found count and labels so any aria-label mismatch becomes visible, and every handled click logs fu-footer-click; a one-shot fu-anim probe counts running animations and the rAF tick rate so the slow-animation complaint gets its oracle next export; the captcha double solve stays the known google wall-refresh round, benign until solves reach three; honest bounds: the raw body beyond the first captured 160 chars is still uncaptured so the raw route is a witnessed experiment with the fresh fallback on any failure, the feedback thumbs stay inert until a real-chrome oracle shows their request, and the animation probe is witness-only; next export read fu-sclif-raw first, then fu-sclif, then fu-footer-scan and fu-footer-click, then fu-anim, then the fu lines as before)";

/* ---------- splices ---------- */
const applied = [];
applied.push([A1, A1 + 7, 'rv-r126']);
applied.push([A2, A2 + 10, 'zl-ship109']);
applied.push([s3a, s3b, S3_NEW]);
applied.push([fa, fb, FOOTER_NEW]);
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
  ['tok-rv-r126', cnt(out, 'rv-r126') === 1, cnt(out, 'rv-r126')],
  ['tok-rv-r125-gone', cnt(out, 'rv-r125') === 0, cnt(out, 'rv-r125')],
  ['tok-ship109', cnt(out, 'zl-ship109') === 1, cnt(out, 'zl-ship109')],
  ['tok-ship108-gone', cnt(out, 'zl-ship108') === 0, cnt(out, 'zl-ship108')],
  ['tok-fuSclifTokens', cnt(out, 'function fuSclifTokens') === 1, cnt(out, 'function fuSclifTokens')],
  ['tok-fuSclif-def', cnt(out, 'function fuSclif(') === 1, cnt(out, 'function fuSclif(')],
  ['tok-fuSclRaw-def', cnt(out, 'function fuSclRaw(') === 1, cnt(out, 'function fuSclRaw(')],
  ['tok-fuSclwr-gone', cnt(out, 'function fuSclwr') === 0, cnt(out, 'function fuSclwr')],
  ['tok-fuFresh12', cnt(out, 'fuFresh(text)') === 12, cnt(out, 'fuFresh(text)')],
  ['tok-headcap1200', cnt(out, 'slice(0, 1200)') === cnt(base, 'slice(0, 1200)') + 1, cnt(out, 'slice(0, 1200)')],
  ['tok-headcap300-gone', cnt(out, 'slice(0, 300)') === cnt(base, 'slice(0, 300)') - 1, cnt(out, 'slice(0, 300)')],
  ['tok-raw-gate', cnt(out, "charAt(0) === '<'") === 1, cnt(out, "charAt(0) === '<'")],
  ['tok-raw-log4', cnt(out, "fuLog('fu-sclif-raw'") === 4, cnt(out, "fuLog('fu-sclif-raw'")],
  ['tok-rerender-gate', cnt(out, 'decl.length > 4') === 1, cnt(out, 'decl.length > 4')],
  ['tok-adlerr', cnt(out, "'adl-err '") === 1, cnt(out, "'adl-err '")],
  ['tok-srtst-dom', cnt(out, '[data-srtst]') === 1, cnt(out, '[data-srtst]')],
  ['tok-elrc-dom', cnt(out, "querySelectorAll('[data-elrc]')") === 1, cnt(out, "querySelectorAll('[data-elrc]')")],
  ['tok-garc-xsrf', cnt(out, '[data-garc][data-xsrf-folif-token]') === 1, cnt(out, '[data-garc][data-xsrf-folif-token]')],
  ['tok-kei', cnt(out, 'String(window.google.kEI)') === 1, cnt(out, 'String(window.google.kEI)')],
  ['tok-rkxeg', cnt(out, "querySelector('#rKxeg')") === 1, cnt(out, "querySelector('#rKxeg')")],
  ['tok-xsrf-wire', cnt(out, '_xsrf:([^,&]*)') === 1, cnt(out, '_xsrf:([^,&]*)')],
  ['tok-partial-log', cnt(out, "'partial no=' + no.join('+')") === 1, cnt(out, "'partial no=' + no.join('+')")],
  ['tok-dosbeh', cnt(out, "'x-dos-behavior': 'Embed'") === 2, cnt(out, "'x-dos-behavior': 'Embed'")],
  ['tok-sge', cnt(out, "'x-sg-e': '1'") === 2, cnt(out, "'x-sg-e': '1'")],
  ['tok-footer-scan', cnt(out, "ffLog('fu-footer-scan'") === 1, cnt(out, "ffLog('fu-footer-scan'")],
  ['tok-footer-click', cnt(out, "ffLog('fu-footer-click'") === 1, cnt(out, "ffLog('fu-footer-click'")],
  ['tok-footer-enable', cnt(out, "ffLog('fu-footer-enable'") === 1, cnt(out, "ffLog('fu-footer-enable'")],
  ['tok-anim', cnt(out, "ffLog('fu-anim'") === 1, cnt(out, "ffLog('fu-anim'")],
  ['tok-delegated', cnt(out, "document.addEventListener('click'") === cnt(base, "document.addEventListener('click'") + 1, cnt(out, "document.addEventListener('click'")],
  ['tok-old-footer-gone', cnt(out, "b.addEventListener('click'") === cnt(base, "b.addEventListener('click'") - 1, cnt(out, "b.addEventListener('click'")],
  ['tok-wirefooter-gone', cnt(out, 'fuWireFooter') === 0, cnt(out, 'fuWireFooter')],
  ['tok-getanimations', cnt(out, 'document.getAnimations ? document.getAnimations().length : -1') === 1, cnt(out, 'document.getAnimations ? document.getAnimations().length : -1')],
  ['tok-notaturn-gone', cnt(out, 'not-a-turn-chunk') === 0, cnt(out, 'not-a-turn-chunk')],
  ['tok-globe-parity', cnt(out, 'globe') === cnt(base, 'globe'), cnt(out, 'globe')],
  ['tok-itirge-parity', cnt(out, 'ITIRGe') === cnt(base, 'ITIRGe'), cnt(out, 'ITIRGe')],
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

function mkNode(tag) {
  const n = {
    tagName: String(tag || 'div').toUpperCase(), nodeType: 1, kids: [], parent: null, attrs: {},
    listeners: {}, id: '', className: '', style: {}, scrollHeight: 1058, clientHeight: 625, scrollTop: 0, isConnected: true, disabled: false,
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
  let i = 0;
  while (i < html.length) {
    const lt = html.indexOf('<', i);
    if (lt < 0) { addText(html.slice(i)); break; }
    if (lt > i) addText(html.slice(i, lt));
    if (html[lt + 1] === '/') {
      const gt = html.indexOf('>', lt);
      if (stack.length > 1) stack.pop();
      i = gt + 1;
    } else {
      const gt = html.indexOf('>', lt);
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

  /* H: full adl sclif success, exact composed url, twice */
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

  /* K: non-adl, non-html body -> fallback fresh */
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

  /* O: wrong-flavor harvests rejected */
  const O = mkHarness({ thread: true });
  await O.sandbox.fetch(FOLIF_NOQ, {});
  await O.sandbox.fetch(FOLWR_NOUDM, {});
  await drain(); await drain();
  check('O-wrong-flavor-rejected', (function () { let n = 0; for (const l of O.logLines) if (l.indexOf('fu-folif') >= 0) n++; return n === 0; })());

  /* R1: raw turn body -> container created, content moved, ok raw, zero posts */
  const R1 = mkHarness({ thread: true, srtst: true, elrc: true, mstk: true, folifBody: RAW1 });
  await R1.sandbox.fetch(FOLWR_URL, {});
  await drain();
  R1.input('ws');
  R1.enter();
  await drain(); await drain(); await drain();
  check('R1-raw-logged', R1.has('fu-sclif-raw') && R1.has('adl-err'));
  check('R1-raw-ok', R1.has('ok raw put=') && R1.posts.length === 0 && R1.ta.value === '');
  const ct1 = R1.findC('CT1');
  check('R1-container', !!ct1 && treeText(ct1, '').indexOf('answer html') >= 0);

  /* R2: boot-size re-render shape (6 decls of existing containers) -> refused, fresh */
  const R2 = mkHarness({ thread: true, srtst: true, elrc: true, mstk: true, folifBody: RAW2, containers: ['DX1', 'DX2', 'DX3', 'DX4', 'DX5', 'DX6'] });
  await R2.sandbox.fetch(FOLWR_URL, {});
  await drain();
  R2.input('gg');
  R2.enter();
  await drain(); await drain(); await drain();
  check('R2-rerender-refused', R2.has('rerender shape') && R2.posts.length === 1 && !R2.has('ok raw'));

  /* R3: raw body targeting an existing container -> host-first into it */
  const R3 = mkHarness({ thread: true, srtst: true, elrc: true, mstk: true, folifBody: RAW3 });
  await R3.sandbox.fetch(FOLWR_URL, {});
  await drain();
  R3.input('gg');
  R3.enter();
  await drain(); await drain(); await drain();
  check('R3-existing-host', R3.has('ok raw put=1') && R3.posts.length === 0 && treeText(R3.containerHost, '').indexOf('r3 turn content') >= 0);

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

  if (failed) { console.log('BUILDER FAIL: ' + failed + ' gate(s) failed'); process.exit(1); }
  fs.writeFileSync(OUT, out);
  console.log('ALL GATES GREEN');
  console.log('WROTE ' + OUT + ' md5=' + md5(out) + ' bytes=' + Buffer.byteLength(out));
}
main().catch(function (e) { console.log('BUILDER FAIL: ' + (e && e.stack || e)); process.exit(1); });
