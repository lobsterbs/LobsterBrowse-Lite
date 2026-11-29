#!/usr/bin/env node
/* builder128.cjs: r128 over r127. THE BOOT-STALL BATCHING + FLUSH PARITY PASS.
 * Field verdict (here.txt, r127 run): the streaming raw route is proven, zero
 * longtasks across the answer window, flush 4 ms, the r126 freeze case closed.
 * The operator ugly report splits three ways: (1) the boot answer stalls 7.25 s
 * with longtasks to 2.4 s, and our doc-write uncollapse pass owns a convicted
 * share: up to 300 host getBoundingClientRect reads at 7-26 ms each on the
 * 4-core Chromebook interleaved with expansion writes, plus a second pass
 * reading getClientRects on up to 4000 elements interleaved with unhide writes
 * (838 rect reads + 464 gCS reads observed in the stall window). r128 converts
 * both passes to measure-then-apply: all reads first, then all writes, so each
 * pass forces one layout instead of hundreds. (2) The streamed reply never ran
 * the boot reply's post-processing: the flush now calls the sibling uncollapse
 * pass by its closure name (NOT window.__dwUncollapse: the dw module is a var
 * inside the big IIFE, it is not on window; the closure sibling is visible from
 * fuSclStream) and logs three new witnesses: style sheet count + last sheet
 * rule count, the class chain of the first container children, the live
 * animation count. (3) The visible Failed|Try again pair doubles after the
 * flush; the dom probe's change branch gains a dom-vis witness that captures
 * the 5-level parent chain of every visible match, gated on hits so healthy
 * runs pay nothing. No synthesized reveal flip, no blind fix. */
const fs = require('fs');
const crypto = require('crypto');
const vm = require('vm');
const BASE = '/tmp/lb/r127.html';
const OUT = '/tmp/lb/r128.html';
const BASE_MD5 = 'd39125835b0dc42863debdc2864cd8b4';
function md5(s) { return crypto.createHash('md5').update(s, 'utf8').digest('hex'); }
function cnt(s, t) { let n = 0, i = 0; while ((i = s.indexOf(t, i)) >= 0) { n++; i += t.length; } return n; }
let failed = 0;

const base = fs.readFileSync(BASE, 'utf8');
if (md5(base) !== BASE_MD5) { console.log('BUILDER FAIL: base md5 ' + md5(base)); process.exit(1); }
console.log('PASS base-md5-pin');

function needUnique(name, idx) { if (idx < 0 || base.indexOf(name) !== base.lastIndexOf(name)) { console.log('BUILDER FAIL: anchor ' + name); process.exit(1); } return idx; }
const A1 = needUnique('rv-r127', base.indexOf('rv-r127'));
const A2 = needUnique('zl-ship110', base.indexOf('zl-ship110'));
const s3a = needUnique('    /* r127:', base.indexOf('    /* r127:'));
const s3b = needUnique('    function fuAdlFrames', base.indexOf('    function fuAdlFrames'));
const na = needUnique("+ Q + 'r127 (", base.indexOf("+ Q + 'r127 ("));
const nb = base.indexOf("' + Q + NL;", na);
if (nb < 0 || nb <= na) { console.log('BUILDER FAIL: note end'); process.exit(1); }
if (base[nb - 1] !== ')') { console.log('BUILDER FAIL: note end shape'); process.exit(1); }
console.log('PASS note-end-found');

/* non-S3 anchors, all unique */
const OLD_E = `      if (key !== zlLastVis) { zlLastVis = key; flog('dom', key); }
`;
const eAt = needUnique('E-witness line', base.indexOf(OLD_E));
const OLD_A1 = `var hosts = document.querySelectorAll('[data-target-container-id],[data-container-id]'); /* r99.79:`;
const hostsAt = needUnique('hosts line', base.indexOf(OLD_A1));
const OLD_A2 = `        var hr = h0.getBoundingClientRect();
        if (hr.height >= 4) continue;
        var hc = getComputedStyle(h0);
`;
const a2At = needUnique('hosts loop measure point', base.indexOf(OLD_A2));
const B1S = `      for (var i = 0; i < all.length && i < 4000; i++) {`;
const b1s = needUnique('unhide for open', base.indexOf(B1S));
const B1E_ANCHOR = `        /* r99.77: a zero-width but tall box`;
const b1e = needUnique('r99.77 comment', base.indexOf(B1E_ANCHOR));
if (b1e <= b1s) { console.log('BUILDER FAIL: b1 span order'); process.exit(1); }
const RUNN = `      window.__dwRunN = (window.__dwRunN || 0) + 1;`;
const runN = needUnique('dwRunN line', base.indexOf(RUNN));
if (runN < b1e) { console.log('BUILDER FAIL: runN before b1e'); process.exit(1); }
needUnique('dwUncN decl', base.indexOf('  var __dwUncN = 0;'));
needUnique('zlLastVis decl', base.indexOf(`  var zlLastVis = '';`));
if (cnt(base, '__dwPendH') !== 0 || cnt(base, '__dwPendU') !== 0) { console.log('BUILDER FAIL: pend name collision'); process.exit(1); }
if (cnt(base, 'var pj ') !== 0 || cnt(base, 'var pj2') !== 0) { console.log('BUILDER FAIL: pj name collision'); process.exit(1); }
if (cnt(base, 'window.__dwUncollapse') !== 0) { console.log('BUILDER FAIL: unexpected window.__dwUncollapse'); process.exit(1); }
console.log('PASS non-s3-anchors');

/* ---------- S3 span: extract, edit internally ---------- */
const SPAN = base.slice(s3a, s3b);

/* edit 1: comment swap */
const cEnd = SPAN.indexOf('*/');
if (cEnd < 0) { console.log('BUILDER FAIL: comment end'); process.exit(1); }
const NEW_COMMENT = `    /* r128: the streaming raw route is field-proven, so this span keeps its shape and gains the flush parity pass. The r127 export showed the follow up landing with zero longtasks and a four ms flush, but the streamed reply never ran the doc write post processing the boot reply gets, so the flush now calls the sibling uncollapse pass by its closure name and then logs three witnesses: the style sheet count with the last sheet rule count, the class chain of the first container children, and the live animation count, all captured after the pass so the next export sees the true post flush state. The boot stall conviction and its measure then apply fix live in the doc write lane outside this span. */`;
let S3 = NEW_COMMENT + SPAN.slice(cEnd + 2);
console.log('PASS s3-comment-swap');

/* edit 2: the flush gains the uncollapse call + css/cls/anim witnesses */
const OLD_FLUSH = `          fuLog('fu-sclif-body', 'len=' + total + ' head=' + String(headStr || '').slice(0, 1200).replace(/\\s+/g, ' '));
`;
if (cnt(S3, OLD_FLUSH) !== 1) { console.log('BUILDER FAIL: flush anchor n=' + cnt(S3, OLD_FLUSH)); process.exit(1); }
const WIT = `          try { if (typeof __dwUncollapse === 'function') __dwUncollapse(); } catch (eU) {}
          var shN2 = -1, rN2 = -1;
          try { shN2 = document.styleSheets.length; var lsh = document.styleSheets[shN2 - 1]; if (lsh && lsh.cssRules) rN2 = lsh.cssRules.length; } catch (eCss) {}
          fuLog('fu-sclif-css', 'sheets=' + shN2 + ' lastrules=' + rN2);
          var cl1 = '';
          try { if (decls.length) { var cEl = document.querySelector('div[data-container-id="' + decls[0] + '"]'); if (cEl) { var ck1 = cEl.children || []; for (var cqi = 0; cqi < ck1.length && cqi < 12; cqi++) { cl1 += String(ck1[cqi].tagName || '') + '.' + String(ck1[cqi].getAttribute('class') || '').slice(0, 40) + '|'; } } } } catch (eCl) {}
          fuLog('fu-sclif-cls', 'first=' + cl1.slice(0, 500));
          fuLog('fu-sclif-anim', 'anims=' + (typeof document.getAnimations === 'function' ? document.getAnimations().length : -1));
`;
S3 = S3.split(OLD_FLUSH).join(WIT + OLD_FLUSH);
console.log('PASS s3-flush-witnesses');
const S3_NEW = S3;

/* ---------- E witness: dom-vis chain capture in the probe change branch ---------- */
const NEW_E = `      if (key !== zlLastVis) {
        zlLastVis = key; flog('dom', key);
        try {
          if (hits) {
            var cand = document.querySelectorAll('div,span,button'), bl2 = [];
            for (var bi = 0; bi < cand.length && bi < 900; bi++) {
              var tc2 = cand[bi].textContent || '';
              if (tc2 && tc2.length < 60 && /failed|try again/i.test(tc2)) {
                var it2 = cand[bi].innerText || '';
                if (it2 && it2.length < 60 && /failed|try again/i.test(it2)) {
                  var cn2 = [], pe2 = cand[bi];
                  for (var pi3 = 0; pe2 && pe2.nodeType === 1 && pi3 < 5; pi3++) { cn2.push(pe2.tagName + '.' + String(pe2.getAttribute('class') || '').slice(0, 30)); pe2 = pe2.parentElement; }
                  bl2.push(cn2.join('>'));
                  if (bl2.length >= 2) break;
                }
              }
            }
            if (bl2.length) flog('dom-vis', 'chain ' + bl2.join(' # '));
          }
        } catch (eV) {}
      }
`;

/* ---------- DW-A1: hosts line gains the pending batch ---------- */
const NEW_A1 = `var hosts = document.querySelectorAll('[data-target-container-id],[data-container-id]'); var __dwPendH = []; /* r128: measure-then-apply, the r127 export convicted the seven second boot stall on this pass reading up to three hundred host rects at seven to twenty six ms each on the four core chromebook interleaved with expansion writes, so the reads now run first and the writes apply from the batch */ /* r99.79:`;

/* ---------- DW-A2: hosts loop becomes measure phase + apply phase ---------- */
const NEW_A2 = `        var hr = h0.getBoundingClientRect();
        if (hr.height >= 4) continue;
        __dwPendH.push([h0, hr, getComputedStyle(h0)]);
      }
      for (var pj = 0; pj < __dwPendH.length; pj++) {
        var h0 = __dwPendH[pj][0], hr = __dwPendH[pj][1], hc = __dwPendH[pj][2];
`;

/* ---------- DW-B1: the display-none lane defers to the batch ---------- */
const SPAN_B1 = base.slice(b1s, b1e);
const bodyS = SPAN_B1.indexOf('          /* r99.73:');
const bodyE = SPAN_B1.lastIndexOf('          continue;\n') + '          continue;\n'.length;
if (bodyS < 0 || bodyE <= bodyS) { console.log('BUILDER FAIL: bodyCore extract'); process.exit(1); }
if (SPAN_B1.slice(bodyE, bodyE + 10) !== '        }\n') { console.log('BUILDER FAIL: bodyCore tail shape'); process.exit(1); }
const bodyCore = SPAN_B1.slice(bodyS, bodyE);
if (bodyCore.indexOf('var cs0 = getComputedStyle(e);') < 0 || bodyCore.indexOf("'unhide '") < 0) { console.log('BUILDER FAIL: bodyCore content'); process.exit(1); }
const NEW_B1 = `      var __dwPendU = []; /* r128: measure-then-apply for the display none unhide lane, the reads run in the for pass and the writes apply in the pj2 pass after it */
      for (var i = 0; i < all.length && i < 4000; i++) {
        var e = all[i];
        if (e.__zlU || e.__zlDup) continue; /* r99.78: dup-hidden images stay hidden */
        if (!e.getClientRects().length) { __dwPendU.push(e); continue; }
`;

/* ---------- DW-B2: the deferred unhides apply after the read pass ---------- */
const INS_B2 = `      for (var pj2 = 0; pj2 < __dwPendU.length; pj2++) { /* r128: the deferred display none unhides apply here, after the read pass */
        var e = __dwPendU[pj2];
` + bodyCore + `      }
`;

/* ---------- note ---------- */
const NOTE = "+ Q + 'r128 (THE r127 FIELD EXPORT CLOSED THE FREEZE CASE AND MOVED THE WORK TO THE BOOT STALL AND THE POLISH GAPS: the streaming raw route is proven in the field, flavor raw streaming, forty chunks, put twenty two, zero longtasks across the whole answer window, flush four ms, the reply rendered while the network paced the chunks, and the follow up landed in the same conversation, so the r126 fourteen second mega block is closed; the operator ugly and missing animations report now splits three ways: first the boot answer stalls seven and a quarter seconds with longtasks up to two point four seconds and the convicted share is ours, the doc write uncollapse pass reads up to three hundred host rects at seven to twenty six ms each on the four core chromebook interleaved with expansion writes, then a second pass reads client rects on up to four thousand elements interleaved with unhide writes, eight hundred thirty eight rect reads and four hundred sixty four computed style reads observed in the stall window, r128 converts both passes to measure then apply, all reads first then all writes, so each pass forces one layout instead of hundreds; second the visible failed try again pair doubled after our follow up flush, the injected answer carries its own error element, the new dom vis witness captures the five level parent chain of every visible match so the next export names the element, no blind fix shipped; third the reveal animations are a class toggle, one google class hides content with opacity zero and visibility hidden and a second class owns the transition, the wiz runtime that flips those classes is dead in this vessel, the new witnesses decide any future pass, no synthesized flip shipped; the follow up flush now runs the same sibling uncollapse pass by its closure name so the streamed reply gets the boot post processing parity, and three new flush witnesses log the style sheet and rule counts, the class chain of the first container children, and the live animation count; honest bounds: google own parse cost stays, the answer body sends all css first and text last so even perfect segmentation pops once, the collapsed marker shells stay untouched, and captcha was absent again; next export read fu-sclif-flavor first, then fu-sclif-chunk, then fu-sclif-raw, then the new fu-sclif-css, fu-sclif-cls and fu-sclif-anim lines, then dom-vis, then the longtask and loaf lines, then the dw lines)";

/* ---------- splices ---------- */
const applied = [];
applied.push([A1, A1 + 7, 'rv-r128']);
applied.push([A2, A2 + 10, 'zl-ship111']);
applied.push([eAt, eAt + OLD_E.length, NEW_E]);
applied.push([hostsAt, hostsAt + OLD_A1.length, NEW_A1]);
applied.push([a2At, a2At + OLD_A2.length, NEW_A2]);
applied.push([b1s, b1e, NEW_B1]);
applied.push([runN, runN, INS_B2]);
applied.push([s3a, s3b, S3_NEW]);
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
  ['tok-rv-r128', cnt(out, 'rv-r128') === 1, cnt(out, 'rv-r128')],
  ['tok-rv-r127-gone', cnt(out, 'rv-r127') === 0, cnt(out, 'rv-r127')],
  ['tok-ship111', cnt(out, 'zl-ship111') === 1, cnt(out, 'zl-ship111')],
  ['tok-ship110-gone', cnt(out, 'zl-ship110') === 0, cnt(out, 'zl-ship110')],
  ['tok-pendH-declare', cnt(out, 'var __dwPendH = [];') === 1, cnt(out, 'var __dwPendH = [];')],
  ['tok-pendH-push', cnt(out, '__dwPendH.push') === 1, cnt(out, '__dwPendH.push')],
  ['tok-pendH-length', cnt(out, '__dwPendH.length') === 1, cnt(out, '__dwPendH.length')],
  ['tok-pendH-index', cnt(out, '__dwPendH[pj]') === 3, cnt(out, '__dwPendH[pj]')],
  ['tok-pendU-declare', cnt(out, 'var __dwPendU = [];') === 1, cnt(out, 'var __dwPendU = [];')],
  ['tok-pendU-push', cnt(out, '__dwPendU.push') === 1, cnt(out, '__dwPendU.push')],
  ['tok-pendU-length', cnt(out, '__dwPendU.length') === 1, cnt(out, '__dwPendU.length')],
  ['tok-pendU-index', cnt(out, '__dwPendU[pj2]') === 1, cnt(out, '__dwPendU[pj2]')],
  ['tok-pj-loop', cnt(out, 'for (var pj = 0; pj < __dwPendH.length; pj++)') === 1, cnt(out, 'for (var pj = 0; pj < __dwPendH.length; pj++)')],
  ['tok-pj2-loop', cnt(out, 'for (var pj2 = 0; pj2 < __dwPendU.length; pj2++)') === 1, cnt(out, 'for (var pj2 = 0; pj2 < __dwPendU.length; pj2++)')],
  ['tok-dwpend-total', cnt(out, '__dwPend') === cnt(base, '__dwPend') + 10, cnt(out, '__dwPend') + ' base=' + cnt(base, '__dwPend')],
  ['tok-mta-comment', cnt(out, 'r128: measure-then-apply') === 2, cnt(out, 'r128: measure-then-apply')],
  ['tok-gcs-h0-parity', cnt(out, 'getComputedStyle(h0)') === cnt(base, 'getComputedStyle(h0)'), cnt(out, 'getComputedStyle(h0)') + ' base=' + cnt(base, 'getComputedStyle(h0)')],
  ['tok-h0rect-parity', cnt(out, 'h0.getBoundingClientRect()') === cnt(base, 'h0.getBoundingClientRect()'), cnt(out, 'h0.getBoundingClientRect()') + ' base=' + cnt(base, 'h0.getBoundingClientRect()')],
  ['tok-cs0-parity', cnt(out, 'var cs0 = getComputedStyle(e);') === cnt(base, 'var cs0 = getComputedStyle(e);'), cnt(out, 'var cs0 = getComputedStyle(e);') + ' base=' + cnt(base, 'var cs0 = getComputedStyle(e);')],
  ['tok-clientrects-if-parity', cnt(out, 'if (!e.getClientRects().length)') === cnt(base, 'if (!e.getClientRects().length)'), cnt(out, 'if (!e.getClientRects().length)') + ' base=' + cnt(base, 'if (!e.getClientRects().length)')],
  ['tok-unhide-parity', cnt(out, "'unhide '") === cnt(base, "'unhide '"), cnt(out, "'unhide '") + ' base=' + cnt(base, "'unhide '")],
  ['tok-hostexpand-parity', cnt(out, "'host-expand '") === cnt(base, "'host-expand '"), cnt(out, "'host-expand '") + ' base=' + cnt(base, "'host-expand '")],
  ['tok-unc-total', cnt(out, '__dwUncollapse') === cnt(base, '__dwUncollapse') + 2, cnt(out, '__dwUncollapse') + ' base=' + cnt(base, '__dwUncollapse')],
  ['tok-unc-typeof', cnt(out, 'typeof __dwUncollapse') === 1, cnt(out, 'typeof __dwUncollapse')],
  ['tok-unc-window-parity', cnt(out, 'window.__dwUncollapse') === cnt(base, 'window.__dwUncollapse'), cnt(out, 'window.__dwUncollapse') + ' base=' + cnt(base, 'window.__dwUncollapse')],
  ['tok-docss', cnt(out, 'document.styleSheets') === cnt(base, 'document.styleSheets') + 2, cnt(out, 'document.styleSheets') + ' base=' + cnt(base, 'document.styleSheets')],
  ['tok-css-wit', cnt(out, "fuLog('fu-sclif-css'") === 1, cnt(out, "fuLog('fu-sclif-css'")],
  ['tok-cls-wit', cnt(out, "fuLog('fu-sclif-cls'") === 1, cnt(out, "fuLog('fu-sclif-cls'")],
  ['tok-anim-wit', cnt(out, "fuLog('fu-sclif-anim'") === 1, cnt(out, "fuLog('fu-sclif-anim'")],
  ['tok-domvis-wit', cnt(out, "flog('dom-vis'") === 1, cnt(out, "flog('dom-vis'")],
  ['tok-domkey-parity', cnt(out, "flog('dom', key)") === cnt(base, "flog('dom', key)"), cnt(out, "flog('dom', key)") + ' base=' + cnt(base, "flog('dom', key)")],
  ['tok-flush-line', cnt(out, OLD_FLUSH) === 1, cnt(out, OLD_FLUSH)],
  /* r127 gates kept */
  ['tok-fuSclifTokens', cnt(out, 'function fuSclifTokens') === 1, cnt(out, 'function fuSclifTokens')],
  ['tok-fuSclif-def', cnt(out, 'function fuSclif(') === 1, cnt(out, 'function fuSclif(')],
  ['tok-fuSclRaw-def', cnt(out, 'function fuSclRaw(') === 1, cnt(out, 'function fuSclRaw(')],
  ['tok-fuSclStream-def', cnt(out, 'function fuSclStream(') === 1, cnt(out, 'function fuSclStream(')],
  ['tok-fuSegTop-def', cnt(out, 'function fuSegTop(') === 1, cnt(out, 'function fuSegTop(')],
  ['tok-fuTagEnd-def', cnt(out, 'function fuTagEnd(') === 1, cnt(out, 'function fuTagEnd(')],
  ['tok-fuSclwr-gone', cnt(out, 'function fuSclwr') === 0, cnt(out, 'function fuSclwr')],
  ['tok-null-gate', cnt(out, 'if (tx === null) return;') === 1, cnt(out, 'if (tx === null) return;')],
  ['tok-getreader-parity', cnt(out, 'getReader') === cnt(base, 'getReader'), cnt(out, 'getReader') + ' base=' + cnt(base, 'getReader')],
  ['tok-textdecoder-parity', cnt(out, 'TextDecoder') === cnt(base, 'TextDecoder'), cnt(out, 'TextDecoder') + ' base=' + cnt(base, 'TextDecoder')],
  ['tok-rtext-parity', cnt(out, 'r.text()') === cnt(base, 'r.text()'), cnt(out, 'r.text()') + ' base=' + cnt(base, 'r.text()')],
  ['tok-fuFresh13', cnt(out, 'fuFresh(text)') === 13, cnt(out, 'fuFresh(text)')],
  ['tok-raw-log8', cnt(out, "fuLog('fu-sclif-raw'") === 8, cnt(out, "fuLog('fu-sclif-raw'")],
  ['tok-rawlog2-parity', cnt(out, "fuLog('fu-sclif-body'") === cnt(base, "fuLog('fu-sclif-body'"), cnt(out, "fuLog('fu-sclif-body'") + ' base=' + cnt(base, "fuLog('fu-sclif-body'")],
  ['tok-errlog-parity', cnt(out, "fuLog('fu-sclif-err'") === cnt(base, "fuLog('fu-sclif-err'"), cnt(out, "fuLog('fu-sclif-err'") + ' base=' + cnt(base, "fuLog('fu-sclif-err'")],
  ['tok-flavor-log', cnt(out, "fuLog('fu-sclif-flavor'") === 1, cnt(out, "fuLog('fu-sclif-flavor'")],
  ['tok-chunk-log', cnt(out, "fuLog('fu-sclif-chunk'") === 1, cnt(out, "fuLog('fu-sclif-chunk'")],
  ['tok-raw-gate2', cnt(out, "charAt(0) === '<'") === 2, cnt(out, "charAt(0) === '<'")],
  ['tok-rerender-stream', cnt(out, 'declN > 4') === 1, cnt(out, 'declN > 4')],
  ['tok-rerender-fallback', cnt(out, 'decl.length > 4') === 1, cnt(out, 'decl.length > 4')],
  ['tok-adlerr', cnt(out, "'adl-err '") === 1, cnt(out, "'adl-err '")],
  ['tok-headcap1200-parity', cnt(out, 'slice(0, 1200)') === cnt(base, 'slice(0, 1200)'), cnt(out, 'slice(0, 1200)') + ' base=' + cnt(base, 'slice(0, 1200)')],
  ['tok-headcap300-parity', cnt(out, 'slice(0, 300)') === cnt(base, 'slice(0, 300)'), cnt(out, 'slice(0, 300)') + ' base=' + cnt(base, 'slice(0, 300)')],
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
  ['tok-delegated', cnt(out, "document.addEventListener('click'") === cnt(base, "document.addEventListener('click'"), cnt(out, "document.addEventListener('click'")],
  ['tok-old-footer-parity', cnt(out, "b.addEventListener('click'") === cnt(base, "b.addEventListener('click'"), cnt(out, "b.addEventListener('click'")],
  ['tok-wirefooter-gone', cnt(out, 'fuWireFooter') === 0, cnt(out, 'fuWireFooter')],
  ['tok-getanimations', cnt(out, 'document.getAnimations ? document.getAnimations().length : -1') === 1, cnt(out, 'document.getAnimations ? document.getAnimations().length : -1')],
  ['tok-getanimations-typeof', cnt(out, 'typeof document.getAnimations === ' + "'function'") === 1, cnt(out, 'typeof document.getAnimations === ' + "'function'")],
  ['tok-notaturn-gone', cnt(out, 'not-a-turn-chunk') === 0, cnt(out, 'not-a-turn-chunk')],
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
  sandbox.__dwUncollapse = function () { logLines.push('dw-unc-mock'); };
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

/* ---------- DW smoke: the reworked uncollapse pass, batched phases proven by call order ---------- */
function dwSmoke() {
  const order = [];
  const flogs = [];
  function SNode(name, o) {
    o = o || {};
    const n = {
      name: name, tagName: (o.tag || 'DIV').toUpperCase(), nodeType: 1, kids: [], attrs: {}, __zlU: 0, __zlDup: 0, writes: [],
      textContent: o.text || '', innerText: o.text || '',
      offsetWidth: o.ow !== undefined ? o.ow : 100, scrollHeight: o.sh !== undefined ? o.sh : 50, clientHeight: o.ch !== undefined ? o.ch : 50,
      __cs: o.cs || null,
    };
    n.style = { setProperty: function (k, v) { order.push(name + ':write'); n.writes.push(k + '=' + v); } };
    n.getBoundingClientRect = function () { order.push(name + ':read'); return { width: o.w || 0, height: o.h || 0, top: 0, left: 0, right: o.w || 0, bottom: o.h || 0 }; };
    n.getClientRects = function () { order.push(name + ':cread'); return o.rects ? [{ width: 10, height: 10 }] : []; };
    n.closest = function (sel) { if (sel === '[data-container-id]' || sel === '[data-container-id="main-col"]' || sel === '.CKgc1d') return true; return null; };
    n.getAttribute = function (k) { return Object.prototype.hasOwnProperty.call(n.attrs, k) ? n.attrs[k] : null; };
    n.querySelector = function () { return null; };
    n.querySelectorAll = function () { return []; };
    n.matches = function () { return false; };
    Object.defineProperty(n, 'children', { get: function () { return n.kids.slice(); } });
    Object.defineProperty(n, 'childElementCount', { get: function () { return n.kids.length; } });
    Object.defineProperty(n, 'parentElement', { get: function () { return null; } });
    n.classList = { add: function () {} };
    n.appendChild = function (c) { n.kids.push(c); return c; };
    return n;
  }
  const rootN = SNode('root', {});
  rootN.querySelectorAll = function (q) { if (q === 'div,span,section,li,ul,img') return [eU, eV]; return []; };
  const kB1 = SNode('kB1', { w: 200, h: 40 });
  const kB2 = SNode('kB2', { w: 200, h: 40 });
  const kB3 = SNode('kB3', { w: 200, h: 40 });
  const hA = SNode('hA', { w: 100, h: 50 }); hA.kids.push(kB1);
  const hB = SNode('hB', { w: 1100, h: 0 }); hB.kids.push(kB2);
  const hC = SNode('hC', { w: 1100, h: 0 }); hC.kids.push(kB3);
  const eU = SNode('eU', { rects: false, cs: { display: 'none', overflowY: 'visible', position: 'static', cssFloat: 'none' }, text: 'this reply failed, try again soon please', ow: 0, sh: 400, ch: 0 });
  const eV = SNode('eV', { rects: true, ow: 100, sh: 50, ch: 50 });
  const docMock = {
    querySelector: function (q) { if (q === '[data-container-id="main-col"]') return rootN; if (q === '.CKgc1d') return null; return null; },
    querySelectorAll: function (q) {
      if (q === '[data-target-container-id],[data-container-id]') return [hA, hB, hC];
      return [];
    },
    getElementById: function () { return null; },
    createElement: function (t) { return SNode('mk' + t, {}); },
    body: {}, head: {},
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
  if (dwSrc.indexOf('__dwPendH') < 0 || dwSrc.indexOf('__dwPendU') < 0 || dwSrc.indexOf('for (var pj2') < 0) { console.log('BUILDER FAIL: dw extract content'); process.exit(1); }
  vm.runInContext(dwSrc, ctx);
  if (typeof sb.__dwUncollapse !== 'function') { console.log('BUILDER FAIL: dw eval'); process.exit(1); }
  sb.__dwUncollapse();
  /* assertions */
  const hostReads = [], hostWrites = [];
  order.forEach(function (e, i) { if (/^h[A-C]:read$/.test(e)) hostReads.push(i); if (/^h[A-C]:write$/.test(e)) hostWrites.push(i); });
  const eReads = [], eWrites = [];
  order.forEach(function (e, i) { if (/^e[UV]:cread$/.test(e)) eReads.push(i); if (/^e[UV]:write$/.test(e)) eWrites.push(i); });
  check('DW-host-reads-batched', hostReads.length === 3 && hostWrites.length > 0 && Math.max.apply(null, hostReads) < Math.min.apply(null, hostWrites));
  check('DW-clientrects-batched', eReads.length === 2 && eWrites.length > 0 && Math.max.apply(null, eReads) < Math.min.apply(null, eWrites));
  check('DW-healthy-untouched', hA.writes.length === 0 && hA.__zlU === 0);
  check('DW-collapsed-expanded', hB.writes.length >= 4 && hC.writes.length >= 4 && hB.__zlU === 1 && hC.__zlU === 1);
  check('DW-unhide-applied', eU.writes.some(function (w) { return w.indexOf('display=block') === 0; }) && eU.__zlU === 1);
  check('DW-flogs', flogs.some(function (l) { return l.indexOf('host-expand') >= 0; }) && flogs.some(function (l) { return l.indexOf('unhide ') >= 0; }) && flogs.some(function (l) { return l.indexOf('dw-after') >= 0; }));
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

  /* R1: streamed raw turn body -> flavor witness, container created, content moved, ok raw, zero posts, flush parity pass + witnesses */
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
  check('R1-unc-at-flush', R1.has('dw-unc-mock'));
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
  const S3 = mkHarness({ thread: true, srtst: true, elrc: true, mstk: true, folifBody: RAW6 });
  await S3.sandbox.fetch(FOLWR_URL, {});
  await drain();
  S3.input('gg');
  S3.enter();
  await drain(); await drain(); await drain(); await drain();
  const ct3 = S3.findC('CT3');
  check('S3-quote-gt', S3.has('ok raw put=') && !!ct3 && treeText(ct3, '').indexOf('t3') >= 0);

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

  /* S5: target arrives before its decl -> pending queue resolves into the new container at flush */
  const S5 = mkHarness({ thread: true, srtst: true, elrc: true, mstk: true, folifBody: RAW5A + RAW5B, chunks: [RAW5A, RAW5B] });
  await S5.sandbox.fetch(FOLWR_URL, {});
  await drain();
  S5.input('gg');
  S5.enter();
  await drain(); await drain(); await drain(); await drain();
  const ct5 = S5.findC('CT5');
  check('S5-pending-decl', S5.has('ok raw put=') && !!ct5 && treeText(ct5, '').indexOf('early') >= 0 && S5.posts.length === 0);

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

  /* R3: raw body targeting an existing container -> host-first into it */
  const R3 = mkHarness({ thread: true, srtst: true, elrc: true, mstk: true, folifBody: RAW3 });
  await R3.sandbox.fetch(FOLWR_URL, {});
  await drain();
  R3.input('gg');
  R3.enter();
  await drain(); await drain(); await drain(); await drain();
  check('R3-existing-host', R3.has('ok raw put=1') && R3.posts.length === 0 && treeText(R3.containerHost, '').indexOf('r3 turn content') >= 0);

  /* S8: readerless response -> r.text() fallback -> r126 raw route intact */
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

  /* DW smoke: batched phases on the reworked uncollapse pass */
  dwSmoke();

  /* E smoke: dom-vis chain capture */
  eSmoke();

  if (failed) { console.log('BUILDER FAIL: ' + failed + ' gate(s) failed'); process.exit(1); }
  fs.writeFileSync(OUT, out);
  console.log('ALL GATES GREEN');
  console.log('WROTE ' + OUT + ' md5=' + md5(out) + ' bytes=' + Buffer.byteLength(out));
}
main().catch(function (e) { console.log('BUILDER FAIL: ' + (e && e.stack || e)); process.exit(1); });
