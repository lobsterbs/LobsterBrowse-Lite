#!/usr/bin/env node
/* builder141.cjs: r141 over r140. THE LANE FIGHT ROUND. The
 * r140 field export is the healthiest session yet: the AI mode
 * doc booted wgk=22 with zero Nh throws, both folif calls rode
 * the null url clean, turn one rendered through folwr with the
 * real url, and the followup landed whole, so the r139 origin
 * fix and the r140 carve out both passed their first real
 * field test. Two complaints ride the same export, both
 * convicted on our own lanes. One: the massive down arrow is
 * the rail header fight. The rhs header lane hides the rail
 * header, one ms later the pend host loop saw the hidden zero
 * height header as a collapsed host and forced it back with
 * display block important, and the icon clamp had already
 * burned its per icon flag measuring the svg at zero width
 * inside the hidden header, so the three hundred wide arrow
 * was never re measured. The pend host loop now skips hosts
 * flagged by our own header hide, the hide writes display none
 * with important priority, and a zero width icon is not
 * flagged so a later pass re measures it. Two: the followup
 * entrance fade never fired because the followup turn lands
 * raw put without the turn wrapper google own hydration adds,
 * the walk found no wrapper and returned silent. The entrance
 * lane now falls back to the newest turn scope itself and
 * every branch logs its witness. */

const fs = require('fs');
const crypto = require('crypto');
const vm = require('vm');

const BASE = '/tmp/lb/r140.html';
const OUT = '/tmp/lb/r141.html';
const BASE_MD5 = '490116b821fb2f7bb6e231b1fe17ec12';
function md5(s) { return crypto.createHash('md5').update(s, 'utf8').digest('hex'); }
let failed = 0;
function cnt(h, s) { return h.split(s).length - 1; }

const base = fs.readFileSync(BASE, 'utf8');
if (md5(base) !== BASE_MD5) { console.log('BUILDER FAIL: base md5 ' + md5(base)); process.exit(1); }
console.log('PASS base-md5-pin');

function needUnique(name, idx) { if (idx < 0 || base.indexOf(name) !== base.lastIndexOf(name)) { console.log('BUILDER FAIL: anchor ' + name); process.exit(1); } return idx; }

/* ---------- anchors ---------- */
const A1 = needUnique('rv-r140', base.indexOf('rv-r140'));
const A2 = needUnique('zl-ship123', base.indexOf('zl-ship123'));
const na = needUnique("+ Q + 'r140 (", base.indexOf("+ Q + 'r140 ("));
const nb = base.indexOf("' + Q + NL;", na);
if (nb < 0 || nb <= na) { console.log('BUILDER FAIL: note end'); process.exit(1); }
if (base[nb - 1] !== ')') { console.log('BUILDER FAIL: note end shape'); process.exit(1); }
/* r141: the lane fight round, the pend host loop stops un hiding our own hidden rail headers, the hide rides important priority, the clamp re measures zero width icons, and the entrance lane falls back to the newest turn scope with a witness per branch */
const SP = [];
function defSplice(oldS, newS, tag) {
  if (cnt(base, oldS) !== 1) { console.log('BUILDER FAIL: ' + tag + ' sites ' + cnt(base, oldS)); process.exit(1); }
  const p = base.indexOf(oldS);
  if (p + oldS.length > na) { console.log('BUILDER FAIL: ' + tag + ' past note'); process.exit(1); }
  SP.push([p, p + oldS.length, newS, tag]);
}
defSplice("if (h0.__zlU && h0.__zlKC === h0.childElementCount) continue; /* r131: the r130 export convicted the forever loop - the interval pass re expanded the same one hundred eleven elements every eight hundred ms for over seventy seconds, twenty two thousand getBCR calls per five seconds at session end; a marked host whose child count has not moved is done, a new child re arms it */", "if (h0.__zlU && h0.__zlKC === h0.childElementCount) continue; /* r131: the r130 export convicted the forever loop - the interval pass re expanded the same one hundred eleven elements every eight hundred ms for over seventy seconds, twenty two thousand getBCR calls per five seconds at session end; a marked host whose child count has not moved is done, a new child re arms it */\n        if (h0.__zlRHh) continue; /* r141: the r140 field export convicted the rail header fight, the rhs header lane hides the rail header and this pend host loop then saw the hidden zero height header as a collapsed host and forced it back with display block important, so a host flagged by our own header hide never enters the pend plan */", "S1-pend-header-gate");
defSplice("if (zlRhe && !zlRhe.__zlRHh) { try { zlRhe.style.setProperty('display', 'none'); zlRhe.__zlRHh = 1; flog('dw-uncollapse', 'rhs-header hid'); } catch (zlRq6) {} }", "if (zlRhe && !zlRhe.__zlRHh) { try { zlRhe.style.setProperty('display', 'none', 'important'); zlRhe.__zlRHh = 1; flog('dw-uncollapse', 'rhs-header hid'); } catch (zlRq6) {} }", "S2-hide-important");
defSplice("          if (zlRv.__zlRIc) continue;\n          zlRv.__zlRIc = 1;\n          var zlRw = 0;\n          try { zlRw = zlRv.getBoundingClientRect().width; } catch (zlRq7) {}\n          if (zlRw > 120) { try { zlRv.style.setProperty('width', '20px'); zlRv.style.setProperty('height', '20px'); zlRv.__zlRIk = 1; flog('dw-uncollapse', 'rhs-icon clamp w=' + Math.round(zlRw)); } catch (zlRq8) {} }", "          if (zlRv.__zlRIc) continue;\n          var zlRw = 0;\n          try { zlRw = zlRv.getBoundingClientRect().width; } catch (zlRq7) {}\n          if (!zlRw) continue; /* r141: the r140 field export convicted the clamp miss, the seen flag burned while the icon measured zero width inside the hidden header, so when the header came back the three hundred wide arrow was never re measured, a zero width icon is not flagged and a later pass re measures it */\n          zlRv.__zlRIc = 1;\n          if (zlRw > 120) { try { zlRv.style.setProperty('width', '20px'); zlRv.style.setProperty('height', '20px'); zlRv.__zlRIk = 1; flog('dw-uncollapse', 'rhs-icon clamp w=' + Math.round(zlRw)); } catch (zlRq8) {} }", "S3-clamp-rearm");
defSplice("var zlTy = zlTn && zlTn.closest ? zlTn.closest('.tonYlb') : null; if (!zlTy || zlTy.__zlFuE) return; var zlTk = document.querySelectorAll('.tonYlb'); if (zlTk.length && zlTk[0] === zlTy) return; zlTy.__zlFuE = 1; if (!window.__zlFuKF) { window.__zlFuKF = 1; var zlFuKf = document.createElement('style'); zlFuKf.textContent = '@keyframes fade-in-new-response{0%{opacity:0}to{opacity:1}}'; try { (document.head || document.documentElement).appendChild(zlFuKf); } catch (zlEn1) {} } zlTy.style.setProperty('animation', 'fade-in-new-response 150ms cubic-bezier(0.3,0,0.8,0.15)'); fuLog('fu-sclif-anim', 'entrance fade-in-new-response tonYlb=1');", "var zlTy = zlTn && zlTn.closest ? zlTn.closest('.tonYlb') : null; /* r141: the r140 field export convicted the silent skip, the followup turn lands raw put without the turn wrapper google own hydration adds later, the walk found no wrapper and the lane returned with no fade and no witness while the export read zero wrapper mentions after the followup landed, so the fade now falls back to the newest turn scope itself and every branch logs its witness */ var zlFb = 0; if (!zlTy) { if (!zlTn || zlTn.__zlFuE || zlTs[0] === zlTn) return; zlTn.__zlFuE = 1; zlFb = 1; } else if (zlTy.__zlFuE) return; if (!window.__zlFuKF) { window.__zlFuKF = 1; var zlFuKf = document.createElement('style'); zlFuKf.textContent = '@keyframes fade-in-new-response{0%{opacity:0}to{opacity:1}}'; try { (document.head || document.documentElement).appendChild(zlFuKf); } catch (zlEn1) {} } if (zlFb) { zlTn.style.setProperty('animation', 'fade-in-new-response 150ms cubic-bezier(0.3,0,0.8,0.15)'); fuLog('fu-sclif-anim', 'entrance fade-fallback CKgc1d tonYlb=0'); return; } var zlTk = document.querySelectorAll('.tonYlb'); if (zlTk.length && zlTk[0] === zlTy) { if (zlTs[0] !== zlTn && !window.__zlFuS1) { window.__zlFuS1 = 1; fuLog('fu-sclif-anim', 'entrance skip first'); } return; } zlTy.__zlFuE = 1; zlTy.style.setProperty('animation', 'fade-in-new-response 150ms cubic-bezier(0.3,0,0.8,0.15)'); fuLog('fu-sclif-anim', 'entrance fade-in-new-response tonYlb=1');", "S4-entrance-fallback");
SP.sort(function (x, y) { return x[0] - y[0]; });
for (let k = 1; k < SP.length; k++) if (SP[k][0] < SP[k - 1][1]) { console.log('BUILDER FAIL: splice overlap at ' + SP[k][3]); process.exit(1); }
if (SP[SP.length - 1][1] > na) { console.log('BUILDER FAIL: splice past note'); process.exit(1); }
console.log('PASS anchors');

/* ---------- note ---------- */
const NOTE = "+ Q + 'r141 (THE LANE FIGHT ROUND AND THE FIRST HEALTHY FIELD TEST OF BOTH ORIGIN SHIMS: the r140 field export is the healthiest session yet, the AI mode doc booted wgk=22 with ctl=226 and ab=171 and zero Nh throws for the whole session, both folif calls rode the null url clean, the homepage boot and the composed followup, so the r139 folif origin fix passed its first real field test, turn one rendered through folwr with the real url as the r140 carve out proof, and the followup landed whole with put=21 hosts=17 and the fu-sclif-tree scopes grew to two; two complaints ride the same export and both convict our own lanes, not google: one, the massive down arrow is the rail header fight, the rhs header lane hides the rail header and one ms later the pend host loop saw the hidden zero height header as a collapsed host and forced it back with display block important, the outline dump caught the header alive with the exact pend signature style while the hide witness had fired, and the icon clamp had already burned its per icon seen flag while the svg measured zero width inside the hidden header so the three hundred wide arrow was never re measured; the fix is three fold, the pend host loop now skips any host flagged by our own header hide, the hide writes display none with important priority, and a zero width icon is not flagged so a later pass re measures it; two, the followup entrance fade never fired because the followup turn lands raw put without the turn wrapper google own hydration adds, the walk found no wrapper and the lane returned silent with no witness, the export reads zero wrapper mentions after the followup landed while the post dump still reads st=0 dz=0 unhydrated; the entrance lane now falls back to the newest turn scope itself when the walk finds no wrapper, and every branch logs its witness, fade-fallback for the no wrapper case and skip first for the first turn exception, so the next export reads the exact branch; honest bounds: both fixes are untested in the field until a healthy doc renders turn one and a followup lands again, the arrow conviction rests on the outline dump of the sticky rail plus the native oracle that hides the whole header, the fade fallback animates the scope element and not the wrapper google would have added, and the rhclamp read may grow above zero once the clamp re measures live icons; next export read order: nav lines first with the same-page throttled witness, then the null-origin folif line among the req enters, then the wgk read where only wgk above 0 docs test anything, then the turn one answer must render, then the followup flow with the fu-sclif family and the fu-sclif-tree line where scopes must grow by one, then fu-sclif-post for the post followup state and the gsZh2b DzT1rd and CCW8cb probes and the rail state fields, then the entrance line on the anim lane where fade-fallback means the fallback fired and skip first means the first turn exception, then the rhs-header and rhs-icon and rhs-stub lines among the dw lines where the header must now stay hidden and the stub lane still hides only the empty OIPUDf stub, then jserr and jserrb with the emsg window and the three slices, then blobmod lines mapping the blob frames, then bfolif len and head lines, then fu-wizboot, then doc 200 and sorry state, then f-dom-vis with the doc-write-prompt thread-end first among them, then visfix-scan with the state family, and the fu-sclif-tree scopes read rides the whole thread)";

/* ---------- splices ---------- */
/* ---------- splices ---------- */
const applied = [];
applied.push([A1, A1 + 7, 'rv-r141']);
applied.push([A2, A2 + 10, 'zl-ship124']);
for (const sp of SP) applied.push(sp);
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
  /* badge + version */
  ['tok-rv-r141', cnt(out, 'rv-r141') === 1, cnt(out, 'rv-r141')],
  ['tok-rv-r140-gone', cnt(out, 'rv-r140') === 0, cnt(out, 'rv-r140')],
  ['tok-rv-r139-gone', cnt(out, 'rv-r139') === 0, cnt(out, 'rv-r139')],
  ['tok-rv-r138-gone', cnt(out, 'rv-r138') === 0, cnt(out, 'rv-r138')],
  ['tok-rv-r137-gone', cnt(out, 'rv-r137') === 0, cnt(out, 'rv-r137')],
  ['tok-ship124', cnt(out, 'zl-ship124') === 1, cnt(out, 'zl-ship124')],
  ['tok-ship123-gone', cnt(out, 'zl-ship123') === 0, cnt(out, 'zl-ship123')],
  ['tok-ship122-gone', cnt(out, 'zl-ship122') === 0, cnt(out, 'zl-ship122')],
  ['tok-ship121-gone', cnt(out, 'zl-ship121') === 0, cnt(out, 'zl-ship121')],
  ['tok-ship120-gone', cnt(out, 'zl-ship120') === 0, cnt(out, 'zl-ship120')],
  /* the r132 sge alignment, preserved */
  ['tok-sge-bare-gone', cnt(out, "'x-sg-e': '1'") === 0, cnt(out, "'x-sg-e': '1'")],
  ['tok-sge-native', cnt(out, "'x-sg-e': '1,isrpe=1,hcs=1'") === 2, cnt(out, "'x-sg-e': '1,isrpe=1,hcs=1'")],
  ['tok-sge-total', cnt(out, 'x-sg-e') === 2, cnt(out, 'x-sg-e')],
  ['tok-r132-comment', cnt(out, 'r132:') === 2, cnt(out, 'r132:')],
  /* the r133 sorry-loop fix */
  /* r136: 1, the throttle comment it rewrote now speaks r136 */
  ['tok-r133-comment', cnt(out, 'r133:') === 1, cnt(out, 'r133:')],
  ['tok-throttle-witness', cnt(out, 'same-page throttled') === 2, cnt(out, 'same-page throttled')],
  ['tok-cond-force', cnt(out, 'force: !(dnavG && !zb && (tab.url === dnavU || zlSameSearch(tab.url, dnavU)))') === 1, cnt(out, 'force: !(dnavG && !zb && (tab.url === dnavU || zlSameSearch(tab.url, dnavU)))')],
  ['tok-force-old-gone', cnt(out, 'ct: d.ct, force: true });') === 0, cnt(out, 'ct: d.ct, force: true });')],
  ['tok-throttle-plain-gone', cnt(out, 'return;  /* same-page nav throttle */') === 0, cnt(out, 'return;  /* same-page nav throttle */')],
  ['tok-throttle-family', cnt(out, 'same-page nav throttle') === 1, cnt(out, 'same-page nav throttle')],
  /* the r134 folif one-shot fix */
  ['tok-r134-comment', cnt(out, 'r134:') === 3, cnt(out, 'r134:')],
  ['tok-walkD', cnt(out, 'function walkD') === 1, cnt(out, 'function walkD')],
  ['tok-nested-reg', cnt(out, 'declEls[dcid] = n;') === 1, cnt(out, 'declEls[dcid] = n;')],
  ['tok-pend-aware', cnt(out, 'pend[p3] && pend[p3].n === n') === 1, cnt(out, 'pend[p3] && pend[p3].n === n')],
  ['tok-old-walk2-gone', cnt(out, "{ hasT = true; return; } var c2") === 0, cnt(out, "{ hasT = true; return; } var c2")],
  ['tok-other-walk-intact', cnt(out, "if (n.getAttribute && n.getAttribute('data-target-container-id')) { hasT = true; return; }") === 1, cnt(out, "if (n.getAttribute && n.getAttribute('data-target-container-id')) { hasT = true; return; }")],
  ['tok-treewit', cnt(out, "fuLog('fu-sclif-tree'") === 1, cnt(out, "fuLog('fu-sclif-tree'")],
  ['tok-treewit-total', cnt(out, 'fu-sclif-tree') === 4, cnt(out, 'fu-sclif-tree')],
  /* the thread-end placement */
  ['tok-thread-end', cnt(out, 'thread-end') === 3, cnt(out, 'thread-end')],
  /* r136: 2, the post followup dump adds the read */
  ['tok-scope-lookup', cnt(out, '.CKgc1d[data-scope-id]') === 3, cnt(out, '.CKgc1d[data-scope-id]')],
  ['tok-fresh-cid-lookup', cnt(out, "document.querySelector('[data-container-id=\"' + cid + '\"]')") === 1, cnt(out, "document.querySelector('[data-container-id=\"' + cid + '\"]')")],
  ['tok-pturn-intact', cnt(out, 'var pturn = __dwPromptTurn();') === 1, cnt(out, 'var pturn = __dwPromptTurn();')],
  /* the timer coalescing */
  ['tok-unc-timer-guard', cnt(out, 'if (!window.__dwUncT2) window.__dwUncT2 = setTimeout') === 1, cnt(out, 'if (!window.__dwUncT2) window.__dwUncT2 = setTimeout')],
  ['tok-unc-timer-clear', cnt(out, 'window.__dwUncT2 = 0;') === 1, cnt(out, 'window.__dwUncT2 = 0;')],
  ['tok-unc-timer-unguarded-gone', cnt(out, '    window.__dwUncT2 = setTimeout') === 0, cnt(out, '    window.__dwUncT2 = setTimeout')],
  ['tok-unc-timer-oldclear-gone', cnt(out, 'clearTimeout(window.__dwUncT2)') === 0, cnt(out, 'clearTimeout(window.__dwUncT2)')],
  ['tok-tidy-guard', cnt(out, 'window.__dwTidyT') === 3, cnt(out, 'window.__dwTidyT')],
  ['tok-tidy-unguarded-gone', cnt(out, 'setTimeout(function () { __dwTidy(__dwTsc); }, 1500);') === 0, cnt(out, 'setTimeout(function () { __dwTidy(__dwTsc); }, 1500);')],
  /* the uncollapse rewrite: memo, contents skip, unclamp, budgets, visfix */
  ['tok-zlkc', cnt(out, '__zlKC') === 4, cnt(out, '__zlKC')],
  ['tok-contents-skip', cnt(out, "=== 'contents'") === 2, cnt(out, "=== 'contents'")],
  ['tok-unclamp-plan', cnt(out, "['unclamp', p0, ch0, sh0]") === 1, cnt(out, "['unclamp', p0, ch0, sh0]")],
  ['tok-unclamp-branch', cnt(out, "pl0[0] === 'unclamp'") === 1, cnt(out, "pl0[0] === 'unclamp'")],
  ['tok-unclamp-mark', cnt(out, '__zlUC') === 2, cnt(out, '__zlUC')],
  ['tok-unclamp-log', cnt(out, "'unclamp '") === 1, cnt(out, "'unclamp '")],
  ['tok-visfix-scan', cnt(out, 'visfix-scan') === 2, cnt(out, 'visfix-scan')],
  ['tok-visfix-wide', cnt(out, 'ftx.length > 60 || !zfst') === 1 && cnt(out, "ftx.indexOf('failed') < 0 && ftx.indexOf('try again') < 0") === 0, 'len=' + cnt(out, 'ftx.length > 60 || !zfst') + ' idx=' + cnt(out, "ftx.indexOf('failed') < 0 && ftx.indexOf('try again') < 0")],
  ['tok-rare-budget', cnt(out, '__dwRare') === 12, cnt(out, '__dwRare')],
  ['tok-uncn-perpass', cnt(out, '__dwUncN = 0;') === 2, cnt(out, '__dwUncN = 0;')],
  ['tok-multiroot', cnt(out, 'var roots = document.querySelectorAll') === 1 && cnt(out, 'i < all.length && i < 6000') === 1 && cnt(out, 'i < 4000') === 0, 'roots=' + cnt(out, 'var roots = document.querySelectorAll') + ' cap=' + cnt(out, 'i < all.length && i < 6000') + ' oldcap=' + cnt(out, 'i < 4000')],
  ['tok-rootchain', cnt(out, '__dwRt') === 2, cnt(out, '__dwRt')],
  ['tok-visummary', cnt(out, "if (__dwRare('visummary'))") === 1, cnt(out, "if (__dwRare('visummary'))")],
  ['tok-vishid', cnt(out, '__dwVisHid') === 3, cnt(out, '__dwVisHid')],
  /* r129/r130 shipped state, preserved */
  /* r134: 9, the nested registration adds two declEls reads */
  ['tok-declEls', cnt(out, 'declEls') === 9, cnt(out, 'declEls')],
  ['tok-pendHit', cnt(out, 'pendHit') === 4, cnt(out, 'pendHit')],
  ['tok-move-log', cnt(out, "fuLog('fu-sclif-move'") === 4, cnt(out, "fuLog('fu-sclif-move'")],
  ['tok-pend-log', cnt(out, "fuLog('fu-sclif-pend'") === 1, cnt(out, "fuLog('fu-sclif-pend'")],
  ['tok-revealwit-log', cnt(out, "fuLog('fu-sclif-reveal'") === 1, cnt(out, "fuLog('fu-sclif-reveal'")],
  ['tok-tid-lookup-1', cnt(out, "querySelector('div[data-container-id=\"' + tid + '\"]')") === 1, cnt(out, "querySelector('div[data-container-id=\"' + tid + '\"]')")],
  ['tok-pet-lookup-gone', cnt(out, "querySelector('div[data-container-id=\"' + pe.t + '\"]')") === 0, cnt(out, "querySelector('div[data-container-id=\"' + pe.t + '\"]')")],
  ['tok-cid-lookup-parity', cnt(out, "querySelector('div[data-container-id=\"' + cid + '\"]')") === cnt(base, "querySelector('div[data-container-id=\"' + cid + '\"]')"), cnt(out, "querySelector('div[data-container-id=\"' + cid + '\"]')") + ' base=' + cnt(base, "querySelector('div[data-container-id=\"' + cid + '\"]')")],
  ['tok-flushpass', cnt(out, '__dwFlushPass') === 3, cnt(out, '__dwFlushPass')],
  ['tok-uflush', cnt(out, 'uflush') === 3, cnt(out, 'uflush')],
  ['tok-ucap', cnt(out, 'ucap') === 5, cnt(out, 'ucap')],
  ['tok-uncn-ucap', cnt(out, '__dwUncN < ucap') === 4, cnt(out, '__dwUncN < ucap')],
  ['tok-uncn25-gone', cnt(out, '__dwUncN < 25') === 0, cnt(out, '__dwUncN < 25')],
  ['tok-pendH-total', cnt(out, '__dwPendH') === 8, cnt(out, '__dwPendH')],
  ['tok-pendD-total', cnt(out, '__dwPendD') === 6, cnt(out, '__dwPendD')],
  ['tok-pendU-total', cnt(out, '__dwPendU') === 4, cnt(out, '__dwPendU')],
  ['tok-plan-total', cnt(out, '__dwPlan') === 12, cnt(out, '__dwPlan')],
  ['tok-logq-total', cnt(out, '__dwLogQ') === 7, cnt(out, '__dwLogQ')],
  ['tok-pj-loop', cnt(out, 'for (var pj = 0; pj < __dwPendH.length; pj++)') === 1, cnt(out, 'for (var pj = 0; pj < __dwPendH.length; pj++)')],
  ['tok-pj2-gone', cnt(out, 'for (var pj2') === 0, cnt(out, 'for (var pj2')],
  ['tok-dwlog-15', cnt(out, "flog('dw-uncollapse'") === 15, cnt(out, "flog('dw-uncollapse'")],
  ['tok-hovbar-parity', cnt(out, 'zl-hovbar') === cnt(base, 'zl-hovbar'), cnt(out, 'zl-hovbar') + ' base=' + cnt(base, 'zl-hovbar')],
  /* r135: 3, the r135 note drops the Ixq11d mention, code only */
  ['tok-ixq', cnt(out, 'Ixq11d') === 3, cnt(out, 'Ixq11d')],
  ['tok-waa', cnt(out, 'WaA7fe') === 2, cnt(out, 'WaA7fe')],
  ['tok-dbd-parity', cnt(out, 'DBd2Wb') === cnt(base, 'DBd2Wb'), cnt(out, 'DBd2Wb') + ' base=' + cnt(base, 'DBd2Wb')],
  ['tok-reveal-log', cnt(out, "'reveal '") === 1, cnt(out, "'reveal '")],
  ['tok-visfix-plan', cnt(out, "['visfix', fe, ftx]") === 1, cnt(out, "['visfix', fe, ftx]")],
  ['tok-unc-total-parity', cnt(out, '__dwUncollapse') === cnt(base, '__dwUncollapse'), cnt(out, '__dwUncollapse') + ' base=' + cnt(base, '__dwUncollapse')],
  ['tok-unc-typeof', cnt(out, 'typeof __dwUncollapse') === 1, cnt(out, 'typeof __dwUncollapse')],
  ['tok-css-wit', cnt(out, "fuLog('fu-sclif-css'") === 1, cnt(out, "fuLog('fu-sclif-css'")],
  ['tok-cls-wit', cnt(out, "fuLog('fu-sclif-cls'") === 1, cnt(out, "fuLog('fu-sclif-cls'")],
  ['tok-anim-wit', cnt(out, "fuLog('fu-sclif-anim'") === 4, cnt(out, "fuLog('fu-sclif-anim'")],
  ['tok-domvis-wit', cnt(out, "flog('dom-vis'") === 1, cnt(out, "flog('dom-vis'")],
  ['tok-fuSclifTokens', cnt(out, 'function fuSclifTokens') === 1, cnt(out, 'function fuSclifTokens')],
  ['tok-fuSclif-def', cnt(out, 'function fuSclif(') === 1, cnt(out, 'function fuSclif(')],
  ['tok-fuSclRaw-def', cnt(out, 'function fuSclRaw(') === 1, cnt(out, 'function fuSclRaw(')],
  ['tok-fuSclStream-def', cnt(out, 'function fuSclStream(') === 1, cnt(out, 'function fuSclStream(')],
  ['tok-null-gate', cnt(out, 'if (tx === null) return;') === 1, cnt(out, 'if (tx === null) return;')],
  ['tok-getreader-parity', cnt(out, 'getReader') === cnt(base, 'getReader'), cnt(out, 'getReader') + ' base=' + cnt(base, 'getReader')],
  /* r135: the folif body witness adds typeof plus ctor, base plus two */
  ['tok-textdecoder-parity', cnt(out, 'TextDecoder') === cnt(base, 'TextDecoder'), cnt(out, 'TextDecoder') + ' base=' + cnt(base, 'TextDecoder')],
  ['tok-rtext-parity', cnt(out, 'r.text()') === cnt(base, 'r.text()'), cnt(out, 'r.text()') + ' base=' + cnt(base, 'r.text()')],
  ['tok-fuFresh-parity', cnt(out, 'fuFresh(text)') === cnt(base, 'fuFresh(text)'), cnt(out, 'fuFresh(text)') + ' base=' + cnt(base, 'fuFresh(text)')],
  ['tok-flavor-log', cnt(out, "fuLog('fu-sclif-flavor'") === 1, cnt(out, "fuLog('fu-sclif-flavor'")],
  ['tok-chunk-log', cnt(out, "fuLog('fu-sclif-chunk'") === 1, cnt(out, "fuLog('fu-sclif-chunk'")],
  ['tok-dosbeh', cnt(out, "'x-dos-behavior': 'Embed'") === 2, cnt(out, "'x-dos-behavior': 'Embed'")],
  ['tok-footer-scan', cnt(out, "ffLog('fu-footer-scan'") === 1, cnt(out, "ffLog('fu-footer-scan'")],
  ['tok-globe-parity', cnt(out, 'globe') === cnt(base, 'globe'), cnt(out, 'globe') + ' base=' + cnt(base, 'globe')],
  ['tok-itirge-parity', cnt(out, 'ITIRGe') === cnt(base, 'ITIRGe'), cnt(out, 'ITIRGe') + ' base=' + cnt(base, 'ITIRGe')],
  ['tok-sclwr-harvest', cnt(out, "fuLog('fu-sclwr-harvest'") === 1, cnt(out, "fuLog('fu-sclwr-harvest'")],
  /* the r135 witness round, audit-to-actuals */
  ['tok-r135-comment', cnt(out, 'r135:') === 7, cnt(out, 'r135:')],
  ['tok-jserr-fetch', cnt(out, "flog('jserr'") === 3, cnt(out, "flog('jserr'")],
  ['tok-jserrb-lane', cnt(out, "flog('jserrb'") === 6, cnt(out, "flog('jserrb'")],
  ['tok-jserrb-total', cnt(out, 'jserrb') === 7, cnt(out, 'jserrb')],
  ['tok-blobmod', cnt(out, "flog('blobmod'") === 1, cnt(out, "flog('blobmod'")],
  ['tok-blobmod-total', cnt(out, 'blobmod') === 2, cnt(out, 'blobmod')],
  ['tok-bfolif', cnt(out, "flog('bfolif'") === 2, cnt(out, "flog('bfolif'")],
  ['tok-bfolif-total', cnt(out, 'bfolif') === 3, cnt(out, 'bfolif')],
  ['tok-zfw', cnt(out, '__zfw') === 8, cnt(out, '__zfw')],
  ['tok-zfd', cnt(out, '__zfd') === 3, cnt(out, '__zfd')],
  ['tok-jsE-cap', cnt(out, '__zlJsE') === 4, cnt(out, '__zlJsE')],
  ['tok-jsB-cap', cnt(out, '__zlJsB') === 4, cnt(out, '__zlJsB')],
  ['tok-bm-cap', cnt(out, '__zlBmN') === 4, cnt(out, '__zlBmN')],
  ['tok-fuSelf-mark', cnt(out, 'window.__zlFuSelf = Date.now()') === 1, cnt(out, 'window.__zlFuSelf = Date.now()')],
  ['tok-fuSelf-obs', cnt(out, '(window.__zlFuSelf && Date.now() - window.__zlFuSelf < 300)') === 1, cnt(out, '(window.__zlFuSelf && Date.now() - window.__zlFuSelf < 300)')],
  ['tok-fuSelf-total', cnt(out, '__zlFuSelf') === 3, cnt(out, '__zlFuSelf')],
  ['tok-fucap-widen', cnt(out, "indexOf('jserror') >= 0 ? 2400 : 880") === 1, cnt(out, "indexOf('jserror') >= 0 ? 2400 : 880")],
  ['tok-wizboot-fire', cnt(out, "fuLog('fu-wizboot'") === 1, cnt(out, "fuLog('fu-wizboot'")],
  ['tok-wizboot-total', cnt(out, 'fu-wizboot') === 2, cnt(out, 'fu-wizboot')],
  ['tok-wbsnap', cnt(out, 'function wbSnap') === 1, cnt(out, 'function wbSnap')],
  ['tok-wb-times', cnt(out, 'setTimeout(wbSnap, 2000)') === 1 && cnt(out, 'setTimeout(wbSnap, 10000)') === 1 && cnt(out, 'setTimeout(wbSnap, 30000)') === 1, cnt(out, 'setTimeout(wbSnap, 2000)') + '/' + cnt(out, 'setTimeout(wbSnap, 10000)') + '/' + cnt(out, 'setTimeout(wbSnap, 30000)')],
  /* the r136 fix round, audit-to-actuals */
  ['tok-r136-comment', cnt(out, 'r136:') === 7, cnt(out, 'r136:')],
  ['tok-zlss-def', cnt(out, 'function zlSameSearch(') === 1, cnt(out, 'function zlSameSearch(')],
  ['tok-zlss-total', cnt(out, 'zlSameSearch') === 3, cnt(out, 'zlSameSearch')],
  ['tok-throttle-shape', cnt(out, 'if (!o.force && (t.url === url || zlSameSearch(t.url, url))') === 1, cnt(out, 'if (!o.force && (t.url === url || zlSameSearch(t.url, url))')],
  ['tok-throttle-old-gone', cnt(out, 'if (!o.force && t.url === url') === 0, cnt(out, 'if (!o.force && t.url === url')],
  ['tok-force-shape', cnt(out, 'force: !(dnavG && !zb && (tab.url === dnavU || zlSameSearch(tab.url, dnavU)))') === 1, cnt(out, 'force: !(dnavG && !zb && (tab.url === dnavU || zlSameSearch(tab.url, dnavU)))')],
  ['tok-force-old-gone', cnt(out, 'force: !(dnavG && !zb && tab.url === dnavU)') === 0, cnt(out, 'force: !(dnavG && !zb && tab.url === dnavU)')],
  ['tok-navlog-flags', cnt(out, "'navigate ' + String(url).slice(0, 300) + ' m='") === 1, cnt(out, "'navigate ' + String(url).slice(0, 300) + ' m='")],
  ['tok-button-shield', cnt(out, "fe.tagName === 'BUTTON'") === 1 && cnt(out, "fe.getAttribute('role') === 'button'") === 1, 'tag=' + cnt(out, "fe.tagName === 'BUTTON'") + ' role=' + cnt(out, "fe.getAttribute('role') === 'button'")],
  ['tok-state-family', cnt(out, "'|copied|copy|shared|sharing|") === 1, cnt(out, "'|copied|copy|shared|sharing|")],
  ['tok-visfix-nor', cnt(out, 'kunne ikke') === 1 && cnt(out, '|kopiert|kopier|del|') === 1, 'ku=' + cnt(out, 'kunne ikke') + ' fam=' + cnt(out, '|kopiert|kopier|del|')],
  ['tok-zfst', cnt(out, 'zfst') === 2, cnt(out, 'zfst')],
  ['tok-emsg-window', cnt(out, "indexOf('emsg')") === 3 && cnt(out, ' emsg@') === 3, 'idx=' + cnt(out, "indexOf('emsg')") + ' at=' + cnt(out, ' emsg@')],
  ['tok-emsg-total', cnt(out, 'emsg') === 8, cnt(out, 'emsg')],
  ['tok-jb-vars', cnt(out, 'var jb1') === 1 && cnt(out, 'var jb2') === 1 && cnt(out, 'var jb3') === 1, '1=' + cnt(out, 'var jb1') + ' 2=' + cnt(out, 'var jb2') + ' 3=' + cnt(out, 'var jb3')],
  ['tok-postdump-def', cnt(out, 'function zlPostDump()') === 1, cnt(out, 'function zlPostDump()')],
  ['tok-postdump-fire', cnt(out, 'setTimeout(zlPostDump, 2000)') === 2 && cnt(out, 'setTimeout(zlPostDump, 6000)') === 2, '2s=' + cnt(out, 'setTimeout(zlPostDump, 2000)') + ' 6s=' + cnt(out, 'setTimeout(zlPostDump, 6000)')],
  ['tok-postdump-log', cnt(out, "fuLog('fu-sclif-post'") === 1, cnt(out, "fuLog('fu-sclif-post'")],
  ['tok-postdump-total', cnt(out, 'fu-sclif-post') === 2, cnt(out, 'fu-sclif-post')],
  /* the r137 fix round, audit to actuals */
  ['tok-r137-comment', cnt(out, 'r137:') === 3, cnt(out, 'r137:')],
  ['tok-rhs-scan', cnt(out, "querySelectorAll('div.ofHStc')") === 2, cnt(out, "querySelectorAll('div.ofHStc')")],
  ['tok-rhs-flags', cnt(out, '__zlRhsH') === 5 && cnt(out, '__zlRhsN') === 2, 'h=' + cnt(out, '__zlRhsH') + ' n=' + cnt(out, '__zlRhsN')],
  ['tok-rhs-stub', cnt(out, 'rhs-stub') === 3, cnt(out, 'rhs-stub')],
  ['tok-oipudf', cnt(out, 'OIPUDf') === 3, cnt(out, 'OIPUDf')],
  ['tok-ofhstc', cnt(out, 'div.ofHStc') === 3, cnt(out, 'div.ofHStc')],
  ['tok-zfst-longtoast', cnt(out, "ftx.indexOf('utklippstavlen')") === 1 && cnt(out, 'utklippstavlen') === 1, 'idx=' + cnt(out, "ftx.indexOf('utklippstavlen')") + ' tot=' + cnt(out, 'utklippstavlen')],
  ['tok-zfst-clipboard', cnt(out, "ftx.indexOf('clipboard')") === 1 && cnt(out, 'clipboard') === 14, 'idx=' + cnt(out, "ftx.indexOf('clipboard')") + ' tot=' + cnt(out, 'clipboard')],
  ['tok-kick-probes', cnt(out, "querySelector('.gsZh2b')") === 1 && cnt(out, "querySelector('.DzT1rd')") === 1 && cnt(out, "querySelector('.CCW8cb')") === 1, 'gs=' + cnt(out, "querySelector('.gsZh2b')") + ' dz=' + cnt(out, "querySelector('.DzT1rd')") + ' cb=' + cnt(out, "querySelector('.CCW8cb')")],
  ['tok-kick-classes', cnt(out, 'gsZh2b') === 2 && cnt(out, 'DzT1rd') === 2 && cnt(out, 'CCW8cb') === 2, 'gs=' + cnt(out, 'gsZh2b') + ' dz=' + cnt(out, 'DzT1rd') + ' cb=' + cnt(out, 'CCW8cb')],
  ['tok-postdump-fields', cnt(out, "lr + ' tc=' + tc + ' st=' + st + ' dz=' + dz + ' cb=' + cb") === 1, cnt(out, "lr + ' tc=' + tc + ' st=' + st + ' dz=' + dz + ' cb=' + cb")],
  ['tok-r138-comment', cnt(out, 'r138:') === 3, cnt(out, 'r138:')],
  ['tok-rhs-header', cnt(out, "querySelector('div.hjPQm')") === 1 && cnt(out, 'rhs-header hid') === 1 && cnt(out, 'hjPQm') === 1, 'sel=' + cnt(out, "querySelector('div.hjPQm')") + ' hid=' + cnt(out, 'rhs-header hid') + ' tot=' + cnt(out, 'hjPQm')],
  ['tok-rhs-clamp', cnt(out, "querySelectorAll('svg')") === 2 && cnt(out, 'rhs-icon clamp') === 1, 'sel=' + cnt(out, "querySelectorAll('svg')") + ' log=' + cnt(out, 'rhs-icon clamp')],
  ['tok-rh-flags', cnt(out, '__zlRIc') === 2 && cnt(out, '__zlRIk') === 2 && cnt(out, '__zlRHh') === 3, 'ic=' + cnt(out, '__zlRIc') + ' ik=' + cnt(out, '__zlRIk') + ' hh=' + cnt(out, '__zlRHh')],
  ['tok-entrance-def', cnt(out, 'function zlFuEntrance()') === 1, cnt(out, 'function zlFuEntrance()')],
  ['tok-entrance-fire', cnt(out, 'zlFuEntrance();') === 2, cnt(out, 'zlFuEntrance();')],
  ['tok-entrance-wit', cnt(out, 'entrance fade-in-new-response tonYlb=1') === 1, cnt(out, 'entrance fade-in-new-response tonYlb=1')],
  ['tok-fade', cnt(out, 'fade-in-new-response') === 5, cnt(out, 'fade-in-new-response')],
  ['tok-kf', cnt(out, "'@keyframes fade-in-new-response{0%{opacity:0}to{opacity:1}}'") === 1, cnt(out, "'@keyframes fade-in-new-response{0%{opacity:0}to{opacity:1}}'")],
  ['tok-tonylb', cnt(out, 'tonYlb') === 9, cnt(out, 'tonYlb')],
  ['tok-postdump-rail', cnt(out, "' rhc=' + rc2 + ' rhli=' + rl2 + ' rhid=' + re2 + ' rhclamp=' + ri2") === 1, cnt(out, "' rhc=' + rc2 + ' rhli=' + rl2 + ' rhid=' + re2 + ' rhclamp=' + ri2")],
  /* the r139 fix round, audit to actuals */
  ['tok-r139-comment', cnt(out, 'r139:') === 1, cnt(out, 'r139:')],
  ['tok-r140-comment', cnt(out, 'r140:') === 2, cnt(out, 'r140:')],
  ['tok-blob-null-page', cnt(out, "'blob:null/' + i") === 1, cnt(out, "'blob:null/' + i")],
  ['tok-blob-null-worker', cnt(out, "'blob:null/' + d.id") === 1, cnt(out, "'blob:null/' + d.id")],
  ['tok-realurl-side', cnt(out, '__zlRealUrl') === 1, cnt(out, '__zlRealUrl')],
  ['tok-null-origin-wit', cnt(out, 'null-origin url folif rid=') === 1, cnt(out, 'null-origin url folif rid=')],
  ['tok-null-origin-wit-fol-gone', cnt(out, 'null-origin url fol rid=') === 0, cnt(out, 'null-origin url fol rid=')],
  ['tok-folif-family', cnt(out, "indexOf('/async/folif')") === 4, cnt(out, "indexOf('/async/folif')")],
  ['tok-fol-family-gone', cnt(out, "indexOf('/async/fol')") === 0, cnt(out, "indexOf('/async/fol')")],
  ['tok-jb1-slices', cnt(out, 'jb1.substr(jx1, 440)') === 1 && cnt(out, 'jb1.substr(jx1 + 440, 440)') === 1 && cnt(out, 'jb1.substr(jx1 + 880, 440)') === 1, 'w1=' + cnt(out, 'jb1.substr(jx1, 440)') + ' w2=' + cnt(out, 'jb1.substr(jx1 + 440, 440)') + ' w3=' + cnt(out, 'jb1.substr(jx1 + 880, 440)')],
  ['tok-jb2-slices', cnt(out, 'jb2.substr(jx2, 440)') === 1 && cnt(out, 'jb2.substr(jx2 + 440, 440)') === 1 && cnt(out, 'jb2.substr(jx2 + 880, 440)') === 1, 'w1=' + cnt(out, 'jb2.substr(jx2, 440)') + ' w2=' + cnt(out, 'jb2.substr(jx2 + 440, 440)') + ' w3=' + cnt(out, 'jb2.substr(jx2 + 880, 440)')],
  ['tok-jb3-slices', cnt(out, 'jb3.substr(jx3, 440)') === 1 && cnt(out, 'jb3.substr(jx3 + 440, 440)') === 1 && cnt(out, 'jb3.substr(jx3 + 880, 440)') === 1, 'w1=' + cnt(out, 'jb3.substr(jx3, 440)') + ' w2=' + cnt(out, 'jb3.substr(jx3 + 440, 440)') + ' w3=' + cnt(out, 'jb3.substr(jx3 + 880, 440)')],
  ['tok-w-labels', cnt(out, ' :: w1=') === 3, cnt(out, ' :: w1=')],
  ['tok-window-1100-gone', cnt(out, 'substr(jx1, 1100)') === 0 && cnt(out, 'substr(jx2, 1100)') === 0 && cnt(out, 'substr(jx3, 1100)') === 0, 'j1=' + cnt(out, 'substr(jx1, 1100)') + ' j2=' + cnt(out, 'substr(jx2, 1100)') + ' j3=' + cnt(out, 'substr(jx3, 1100)')],
  /* the r141 fix round, audit to actuals */
  ['tok-r141-comment', cnt(out, 'r141:') === 3, cnt(out, 'r141:')],
  ['tok-pend-header-gate', cnt(out, 'if (h0.__zlRHh) continue;') === 1, cnt(out, 'if (h0.__zlRHh) continue;')],
  ['tok-hide-important', cnt(out, "zlRhe.style.setProperty('display', 'none', 'important')") === 1, cnt(out, "zlRhe.style.setProperty('display', 'none', 'important')")],
  ['tok-clamp-rearm', cnt(out, 'if (!zlRw) continue;') === 1, cnt(out, 'if (!zlRw) continue;')],
  ['tok-entrance-fallback-wit', cnt(out, 'entrance fade-fallback CKgc1d tonYlb=0') === 1, cnt(out, 'entrance fade-fallback CKgc1d tonYlb=0')],
  ['tok-entrance-skip-wit', cnt(out, 'entrance skip first') === 1, cnt(out, 'entrance skip first')],
  ['tok-fus1', cnt(out, '__zlFuS1') === 2, cnt(out, '__zlFuS1')],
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
/* r134: the one-shot turn shapes, nested decls + nested wrappers inside the turn scope */
const RAW8 = '<div data-container-id="ENV8"></div><div eid="ENV8"></div><div><div data-target-container-id="ENV8"><div data-msei="M1">meta</div></div></div><div data-scope-id="T2"><div data-container-id="5"></div><div data-container-id="6"></div><div><div data-target-container-id="5"><div>card five</div></div><div data-target-container-id="6"><div>card six</div></div></div></div>';
const RAW9 = '<div data-scope-id="T3"><div data-container-id="5"></div><div><div data-target-container-id="5"><div>card five</div></div></div><div data-target-container-id="9"><div>orphan nine</div></div></div>';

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
  n.style.setProperty = function (k, v) { n.styleOps = n.styleOps || []; n.styleOps.push(k + '=' + v); n.style[k] = v; };
  n.closest = function (sel) {
    let nd = n;
    while (nd) {
      if (sel === 'div[data-container-id]' && nd.tagName === 'DIV' && nd.getAttribute && nd.getAttribute('data-container-id')) return nd;
      if (sel === 'section.bzXtMb' && nd.tagName === 'SECTION' && String(n.className || '').indexOf('bzXtMb') >= 0) return nd;
      if (sel === '.tonYlb' && nd.tagName === 'DIV' && String(nd.className || '').indexOf('tonYlb') >= 0) return nd;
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
  const tonEl0 = mkNode('div'); tonEl0.className = 'tonYlb Uphzyf';
  const turnEl = mkNode('div'); turnEl.className = 'CKgc1d'; turnEl.setAttribute('data-scope-id', 'turn');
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
  if (cfg.turn) { mainHost.appendChild(tonEl0); tonEl.appendChild(turnEl); }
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
      if (q === '.CKgc1d[data-scope-id]') return cfg.turn ? [turnEl] : [];
      if (q === '.tonYlb') return cfg.turn ? [tonEl0, tonEl] : [];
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

/* ---------- DW smoke r131: two-phase + multi-root + contents skip + memo + unclamp + per-pass budgets, proven by call order across two passes ---------- */
function dwSmoke() {
  const order = [];
  const flogs = [];
  function SNode(name, o) {
    o = o || {};
    const n = {
      name: name, tagName: (o.tag || 'DIV').toUpperCase(), nodeType: 1, kids: [], attrs: {}, __zlU: 0, __zlDup: 0, __zlUC: 0, writes: [], classOps: [],
      textContent: o.text || '', innerText: o.text || '',
      offsetWidth: o.ow !== undefined ? o.ow : 100, scrollHeight: o.sh !== undefined ? o.sh : 50, clientHeight: o.ch !== undefined ? o.ch : 50,
      complete: true, naturalWidth: 120,
      previousElementSibling: null, nextElementSibling: null,
      __cs: o.cs || null,
    };
    n.style = { setProperty: function (k, v) { order.push(name + ':write'); n.writes.push(k + '=' + v); } };
    n.getBoundingClientRect = function () { order.push(name + ':read'); return { width: o.w || 0, height: o.h || 0, top: 0, left: 0, right: o.w || 0, bottom: o.h || 0 }; };
    n.getClientRects = function () { order.push(name + ':cread'); return o.rects === false ? [] : [{ width: 10, height: 10 }]; };
    n.closest = function (sel) { if (sel.indexOf('dialog') >= 0 || sel.indexOf('aria-hidden') >= 0) return null; if (sel === '[data-container-id]' || sel === '[data-container-id="main-col"]' || sel === '.CKgc1d' || sel === 'ul.XSq4R') return true; return null; };
    n.getAttribute = function (k) { return Object.prototype.hasOwnProperty.call(n.attrs, k) ? n.attrs[k] : null; };
    n.querySelector = function (q) { if (o.qs && o.qs[q]) return o.qs[q]; return null; };
    n.querySelectorAll = function () { return []; };
    n.matches = function () { return false; };
    Object.defineProperty(n, 'children', { get: function () { return n.kids.slice(); } });
    Object.defineProperty(n, 'childElementCount', { get: function () { return n.kids.length; } });
    Object.defineProperty(n, 'parentElement', { get: function () { return o.par || null; } });
    n.classList = {
      add: function (c) { order.push(name + ':cls'); n.classOps.push('add ' + c); },
      remove: function (c) { order.push(name + ':cls'); n.classOps.push('remove ' + c); },
    };
    n.appendChild = function (c) { n.kids.push(c); return c; };
    return n;
  }
  /* the cast: capN is the stale height cap above the reply root (the r130 frozen thread box), rootN is one of now several main-col reply roots */
  const capN = SNode('capN', { ch: 300, sh: 900 });
  const rootN = SNode('root', { par: capN });
  const eU = SNode('eU', { rects: false, cs: { display: 'none', overflowY: 'visible', position: 'static', cssFloat: 'none' }, text: 'this reply holds real content for the unhide lane', ow: 0, sh: 400, ch: 0 });
  const eV = SNode('eV', { rects: true, ow: 100, sh: 50, ch: 50 });
  const eX = SNode('eX', { rects: true, ow: 100, sh: 50, ch: 0, text: 'thirty characters of reply text' });
  const eH = SNode('eH', { rects: true, ow: 100, sh: 50, ch: 0, text: '', qs: { button: { fake: 1 } } });
  rootN.querySelectorAll = function (q) { if (q === 'div,span,section,li,ul,img') return [eU, eV, eX, eH]; return []; };
  const NONE_CS = { display: 'none', overflowY: 'hidden', position: 'static', cssFloat: 'none' };
  const kB = SNode('kB', { w: 200, h: 40 });
  const kC = SNode('kC', { w: 200, h: 40 });
  const kZ = SNode('kZ', { w: 0, h: 0 });
  const kZ2 = SNode('kZ2', { w: 0, h: 0 });
  const hA = SNode('hA', { w: 100, h: 50 }); hA.kids.push(kB);
  const hB = SNode('hB', { w: 1100, h: 0, cs: NONE_CS }); hB.kids.push(kZ);
  const hC = SNode('hC', { w: 1100, h: 0, cs: { display: 'contents', overflowY: 'visible', position: 'static', cssFloat: 'none' } }); hC.kids.push(kC);
  const hD = SNode('hD', { w: 1100, h: 0, cs: NONE_CS }); hD.kids.push(kZ2);
  const hE = [], kE = [];
  for (let i = 1; i <= 26; i++) { const ki = SNode('kE' + i, { w: 0, h: 0 }); const hi = SNode('hE' + i, { w: 1100, h: 0, cs: NONE_CS }); hi.kids.push(ki); hE.push(hi); kE.push(ki); }
  const longSrc = new Array(5001).join('x');
  const im1 = SNode('im1', { tag: 'IMG', rects: true }); im1.attrs.src = longSrc;
  const im2 = SNode('im2', { tag: 'IMG', rects: true }); im2.attrs.src = longSrc;
  const rv1 = SNode('rv1', { rects: true, text: 'revealed reply content text' });
  const rv2 = SNode('rv2', { rects: true, text: '' });
  const span1 = SNode('span1', { tag: 'SPAN', text: 'Failed. Something went wrong' });
  const span2 = SNode('span2', { tag: 'SPAN', text: 'Try again' });
  const span3 = SNode('span3', { tag: 'SPAN', text: 'Kopiert' });
  const span4 = SNode('span4', { tag: 'SPAN', text: 'Kopiert til utklippstavlen' });
  const span5 = SNode('span5', { tag: 'SPAN', text: 'Copied to clipboard' });
  const fwrap = SNode('fwrap', {});
  fwrap.querySelectorAll = function (q) { if (q === 'div,span,button') return [span1, span2, span3, span4, span5]; return []; };
  const hostsAll = [hA, hB, hC, hD].concat(hE);
  const docMock = {
    querySelectorAll: function (q) {
      if (q === '[data-container-id="main-col"]') return [rootN];
      if (q === '[data-target-container-id],[data-container-id]') return hostsAll;
      if (q === 'img') return [im1, im2];
      if (q === '.Ixq11d') return [rv1, rv2];
      if (q === 'div.DBd2Wb') return [fwrap];
      return [];
    },
    getElementById: function () { return null; },
    createElement: function (t) { return SNode('mk' + t, {}); },
    body: {}, documentElement: {}, head: { appendChild: function () {} },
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
  if (dwSrc.indexOf('__dwPendH') < 0 || dwSrc.indexOf('__dwPlan') < 0 || dwSrc.indexOf('uflush') < 0 || dwSrc.indexOf('__zlKC') < 0 || dwSrc.indexOf('unclamp') < 0) { console.log('BUILDER FAIL: dw extract content'); process.exit(1); }
  vm.runInContext(dwSrc, ctx);
  if (typeof sb.__dwUncollapse !== 'function') { console.log('BUILDER FAIL: dw eval'); process.exit(1); }
  function rwSplit(ord) {
    const r = [], w = [];
    ord.forEach(function (e, i) { if (/:read$/.test(e) || /:cread$/.test(e)) r.push(i); if (/:write$/.test(e)) w.push(i); });
    return { r: r, w: w };
  }
  function hasRead(ord, nm) { return ord.some(function (e) { return e === nm + ':read' || e === nm + ':cread'; }); }
  /* the r131 contract, exactly: M1 host+descendant reads, A1 host+descendant writes, M2 dup-img+element reads, A2 plan writes, L deferred log reads. No read after the last write except the deferred logs. */
  function phaseProof(ord, planNames, m2Names, maxPost) {
    const a1w = [], a2w = [];
    ord.forEach(function (e, i) {
      const nm = e.slice(0, e.lastIndexOf(':'));
      if (/:write$/.test(e)) { if (planNames.indexOf(nm) >= 0) a2w.push(i); else a1w.push(i); }
    });
    if (!a1w.length || !a2w.length) return { ok: false, why: 'empty phase ' + a1w.length + '/' + a2w.length, post: [] };
    const fw = Math.min.apply(null, a1w.concat(a2w)), lw = Math.max.apply(null, a1w.concat(a2w));
    const m1 = [], m2 = [], post = [];
    ord.forEach(function (e, i) {
      if (!/:(read|cread)$/.test(e)) return;
      const nm = e.slice(0, e.lastIndexOf(':'));
      if (i > lw) post.push(i);
      else if (m2Names.indexOf(nm) >= 0) m2.push(i);
      else m1.push(i);
    });
    if (m1.length === 0 || Math.max.apply(null, m1) >= fw) return { ok: false, why: 'm1 read after first write', post: post };
    if (m2.length === 0 || Math.max.apply(null, a1w) >= Math.min.apply(null, m2)) return { ok: false, why: 'm2 read before a1 done', post: post };
    if (Math.max.apply(null, m2) >= Math.min.apply(null, a2w)) return { ok: false, why: 'a2 write before m2 done', post: post };
    if (post.length > maxPost) return { ok: false, why: 'post reads=' + post.length + ' want<=' + maxPost, post: post };
    return { ok: true, why: 'post=' + post.length, post: post, ord: ord };
  }
  /* ---- PASS 1: the full cast, the per-pass cap spent by the noisy host logs ---- */
  sb.__dwUncollapse();
  const p1 = phaseProof(order, ['im2', 'eU', 'eX', 'span1', 'span2', 'span3', 'span4', 'span5', 'capN'], ['im2', 'eU', 'eV', 'eX', 'eH'], 0);
  check('DW1-two-phase', p1.ok, p1.why);
  /* hosts */
  check('DW1-healthy-untouched', hA.writes.length === 0 && hA.__zlU === 0 && kB.writes.length === 0);
  check('DW1-collapsed-expanded', hB.writes.length >= 4 && hB.__zlU === 1 && hB.__zlKC === 1 && hD.writes.length >= 4 && hD.__zlU === 1);
  check('DW1-contents-skipped', hC.writes.length === 0 && hC.__zlU === 0 && !hasRead(order, 'hC') && kC.writes.length === 0);
  check('DW1-noisy-expanded', hE[0].writes.length >= 4 && hE[25].writes.length >= 4 && kE[0].writes.length >= 4);
  check('DW1-descendant-opened', kZ.writes.length >= 4 && kZ.__zlU === 1 && kZ2.writes.length >= 4);
  const hExp1 = flogs.filter(function (l) { return l.indexOf('host-expand') >= 0; }).length;
  check('DW1-hostlog-cap-25-of-28', hExp1 === 25);
  /* elements */
  check('DW1-unhide-applied', eU.writes.some(function (w) { return w.indexOf('display=block') === 0; }) && eU.__zlU === 1);
  check('DW1-healthy-elem-untouched', eV.writes.length === 0 && eV.__zlU === 0);
  check('DW1-expand-applied', eX.writes.some(function (w) { return w.indexOf('width=auto') === 0; }) && eX.__zlU === 1);
  check('DW1-hovbar-applied', eH.classOps.indexOf('add zl-hovbar') >= 0 && eH.__zlU === 1);
  /* dupimg + reveal */
  check('DW1-dupimg-hidden', im2.writes.some(function (w) { return w.indexOf('display=none') === 0; }) && im2.__zlDup === 1 && im1.writes.length === 0);
  check('DW1-reveal-swap', rv1.classOps.indexOf('remove Ixq11d') >= 0 && rv1.classOps.indexOf('add WaA7fe') >= 0 && rv1.__zlU === 1 && rv2.classOps.length === 0 && rv2.__zlU === 0);
  /* visfix, widened match */
  check('DW1-visfix-wide', span1.writes.some(function (w) { return w.indexOf('display=none') === 0; }) && span2.writes.some(function (w) { return w.indexOf('display=none') === 0; }) && span3.writes.some(function (w) { return w.indexOf('display=none') === 0; }) && span4.writes.some(function (w) { return w.indexOf('display=none') === 0; }) && span5.writes.some(function (w) { return w.indexOf('display=none') === 0; }));
  check('DW1-visfix-flogs', flogs.some(function (l) { return l.indexOf('hid=failed. something went wrong') >= 0; }) && flogs.some(function (l) { return l.indexOf('hid=try again') >= 0; }) && flogs.some(function (l) { return l.indexOf('hid=kopiert') >= 0; }));
  check('DW1-visfix-longtoasts', flogs.some(function (l) { return l.indexOf('hid=kopiert til utklippstavlen') >= 0; }) && flogs.some(function (l) { return l.indexOf('hid=copied to clipboard') >= 0; }));
  /* unclamp */
  check('DW1-unclamp-applied', capN.writes.some(function (w) { return w.indexOf('height=auto') === 0; }) && capN.writes.some(function (w) { return w.indexOf('max-height=none') === 0; }) && capN.__zlUC === 1);
  check('DW1-unclamp-flog', flogs.some(function (l) { return l.indexOf('unclamp ') >= 0 && l.indexOf('was=300/900') >= 0; }));
  /* summary + after */
  check('DW1-visfix-scan', flogs.some(function (l) { return l.indexOf('visfix-scan fw=1 hid=5') >= 0; }));
  check('DW1-dw-after', flogs.some(function (l) { return l.indexOf('dw-after n=') >= 0; }));
  const snap = { hB: hB.writes.length, hD: hD.writes.length, hE1: hE[0].writes.length, hE26: hE[25].writes.length, kZ: kZ.writes.length, capN: capN.writes.length, s1: span1.writes.length, s2: span2.writes.length, s3: span3.writes.length, s4: span4.writes.length, s5: span5.writes.length, uncl: flogs.filter(function (l) { return l.indexOf('unclamp ') >= 0; }).length, vsc: flogs.filter(function (l) { return l.indexOf('visfix-scan') >= 0; }).length };
  /* ---- PASS 2: memo holds, a new child re-arms, budgets reset per pass ---- */
  const kNB = SNode('kNB', { w: 0, h: 0 });
  hB.kids.push(kNB);
  const eY = SNode('eY', { rects: true, ow: 100, sh: 50, ch: 0, text: 'thirty characters of reply text' });
  const allList2 = [eU, eV, eX, eH, eY];
  rootN.querySelectorAll = function (q) { if (q === 'div,span,section,li,ul,img') return allList2; return []; };
  const mark = order.length;
  sb.__dwUncollapse();
  const ord2 = order.slice(mark);
  const p2 = phaseProof(ord2, ['eY'], ['eV', 'eY'], 1);
  check('DW2-two-phase', p2.ok, p2.why);
  check('DW2-deferred-expand-read', p2.post.length === 1 && ord2[p2.post[0]] === 'eY:read');
  check('DW2-rearm-new-kid', hB.writes.length > snap.hB && kNB.writes.length >= 4);
  check('DW2-hostlog-perpass-reset', flogs.filter(function (l) { return l.indexOf('host-expand') >= 0; }).length === 26);
  check('DW2-memo-holds', hD.writes.length === snap.hD && hE[0].writes.length === snap.hE1 && hE[25].writes.length === snap.hE26 && hD.__zlKC === 1 && kZ.writes.length === snap.kZ);
  check('DW2-unclamp-oneshot', capN.writes.length === snap.capN && flogs.filter(function (l) { return l.indexOf('unclamp ') >= 0; }).length === snap.uncl);
  check('DW2-visfix-scan-perpass', flogs.filter(function (l) { return l.indexOf('visfix-scan') >= 0; }).length === snap.vsc + 1 && flogs.some(function (l) { return l.indexOf('visfix-scan fw=1 hid=0') >= 0; }));
  check('DW2-visfix-memo', span1.writes.length === snap.s1 && span2.writes.length === snap.s2 && span3.writes.length === snap.s3 && span4.writes.length === snap.s4 && span5.writes.length === snap.s5);
  check('DW2-new-expand', eY.writes.some(function (w) { return w.indexOf('width=auto') === 0; }) && eY.__zlU === 1);
  check('DW2-memo-skips-have-no-read', !hasRead(ord2, 'hD') && !hasRead(ord2, 'hE1') && !hasRead(ord2, 'hE26') && !hasRead(ord2, 'kZ'));
  check('DW2-contents-still-skipped', hC.writes.length === 0 && !hasRead(ord2, 'hC'));
}
/* ---------- RHS smoke r137: the empty stub hides after two passes, unhides when a list arrives, the populated rail is never touched ---------- */
function rhsSmoke() {
  const rflogs = [];
  function mkSvg(w) { const sv = { ops: [], __zlRIc: 0, __zlRIk: 0, style: { setProperty: function (k, v) { sv.ops.push(k + '=' + v); } }, getBoundingClientRect: function () { return { width: w }; } }; return sv; }
  function RNode(nm, cls, withSvgs) {
    const nd = { tagName: 'DIV', className: cls, __zlRhsN: 0, __zlRhsH: 0, li: null, ops: [], he: null, svgs: null, style: { setProperty: function (k, v) { nd.ops.push(k + '=' + v); } } };
    nd.querySelector = function (q) { if (q === 'li') return nd.li; if (q === 'div.hjPQm') { if (!nd.he) nd.he = { tagName: 'DIV', className: 'hjPQm', __zlRHh: 0, style: { setProperty: function (k, v) { (nd.heops = nd.heops || []).push(k + '=' + v); } } }; return nd.he; } return null; };
    nd.querySelectorAll = function (q) { if (q === 'svg' && withSvgs) { if (!nd.svgs) nd.svgs = [mkSvg(300), mkSvg(20)]; return nd.svgs; } return []; };
    return nd;
  }
  const stub = RNode('stub', 'ofHStc OIPUDf', false);
  const rail = RNode('rail', 'ofHStc qmNpEc', true);
  rail.li = { fake: 1 };
  function mkHost(hh) { const nd = { childElementCount: 1, children: [], ops: [], closest: function (q) { return q === '[data-container-id]' ? { fake: 1 } : null; }, querySelectorAll: function () { return []; }, getBoundingClientRect: function () { return { height: 0 }; }, style: { setProperty: function (k, v) { nd.ops.push(k + '=' + v); } } }; if (hh) nd.__zlRHh = 1; return nd; }
  const ph = mkHost(1), qh = mkHost(0);
  const mainRoot = { parentElement: null, querySelectorAll: function () { return []; } };
  const docMock = { querySelectorAll: function (q) { if (q === 'div.ofHStc') return [stub, rail]; if (q === '[data-container-id="main-col"]') return [mainRoot]; if (q === '[data-target-container-id],[data-container-id]') return [ph, qh]; return []; }, getElementById: function () { return null; }, createElement: function (t) { return RNode('mk' + t, '', false); }, body: {}, documentElement: {}, head: { appendChild: function () {} } };
  const sb = { document: docMock, getComputedStyle: function () { return { display: 'block', overflowY: 'visible', position: 'static', cssFloat: 'none' }; }, flog: function (c, d) { rflogs.push(c + ' ' + (d === undefined ? '' : d)); }, lbx: function () { return false; }, __dwName: function () { return 'X'; }, Math: Math, String: String, Array: Array, Object: Object, setTimeout: function () { return 0; }, clearTimeout: function () {} };
  sb.window = sb;
  const ctx = vm.createContext(sb);
  const dwStart = out.indexOf('  var __dwUncN = 0;');
  const dwEnd = out.indexOf('\n  /* r99.73 diag', dwStart);
  if (dwStart < 0 || dwEnd < 0) { console.log('BUILDER FAIL: rhs extract anchors'); process.exit(1); }
  const dwSrc = out.slice(dwStart, dwEnd);
  if (dwSrc.indexOf('div.ofHStc') < 0 || dwSrc.indexOf('__zlRhsN') < 0 || dwSrc.indexOf('unclamp') < 0) { console.log('BUILDER FAIL: rhs extract content'); process.exit(1); }
  vm.runInContext(dwSrc, ctx);
  if (typeof sb.__dwUncollapse !== 'function') { console.log('BUILDER FAIL: rhs dw eval'); process.exit(1); }
  sb.__dwUncollapse();
  check('RHS1-pass1-no-hide', stub.__zlRhsN === 1 && stub.__zlRhsH === 0);
  check('RHS4-header-hidden', !!stub.he && !!rail.he && stub.he.__zlRHh === 1 && rail.he.__zlRHh === 1 && rflogs.filter(function (l) { return l.indexOf('rhs-header hid') >= 0; }).length === 2);
  check('RHS4-panels-not-hidden', stub.ops.indexOf('display=none') < 0 && rail.ops.indexOf('display=none') < 0);
  check('RHS5-icon-clamp', !!rail.svgs && rail.svgs[0].__zlRIk === 1 && rail.svgs[0].ops.indexOf('width=20px') >= 0 && rail.svgs[0].ops.indexOf('height=20px') >= 0 && rail.svgs[1].__zlRIk === 0 && rflogs.some(function (l) { return l.indexOf('rhs-icon clamp w=300') >= 0; }));
  check('RHS6-pend-header-gate', ph.ops.indexOf('height=auto') < 0 && qh.ops.indexOf('height=auto') >= 0);
  sb.__dwUncollapse();
  check('RHS2-stub-hidden', stub.ops.indexOf('display=none') >= 0 && stub.__zlRhsH === 1);
  check('RHS2-hid-log', rflogs.some(function (l) { return l.indexOf('rhs-stub hid oipudf=1') >= 0; }));
  check('RHS2-rail-not-stubbed', rail.ops.indexOf('display=none') < 0);
  check('RHS2-witness-once', rflogs.filter(function (l) { return l.indexOf('rhs-header hid') >= 0; }).length === 2 && rflogs.filter(function (l) { return l.indexOf('rhs-icon clamp') >= 0; }).length === 1);
  stub.li = { fake: 2 };
  sb.__dwUncollapse();
  check('RHS3-stub-unhidden', stub.__zlRhsH === 0 && stub.ops.some(function (w) { return w === 'display='; }));
  check('RHS3-unhide-log', rflogs.some(function (l) { return l.indexOf('rhs-stub unhide') >= 0; }));
}

/* ---------- ent smoke: the r141 entrance branches on the extracted entrance source ---------- */
function entSmoke() {
  const es = out.indexOf('function zlFuEntrance()');
  const ee = out.indexOf('function zlPostDump()', es);
  if (es < 0 || ee < 0) { console.log('BUILDER FAIL: ent extract anchors'); process.exit(1); }
  const eSrc = out.slice(es, ee);
  if (eSrc.indexOf('entrance fade-fallback CKgc1d tonYlb=0') < 0 || eSrc.indexOf('entrance skip first') < 0) { console.log('BUILDER FAIL: ent extract content'); process.exit(1); }
  function mkE() { const e = { ops: [], parent: null, nm: '', closest: function (s) { let p = this.parent; while (p) { if (p.nm === s) return p; p = p.parent; } return null; }, style: { setProperty: function (k, v) { e.ops.push(k + '=' + v); } } }; return e; }
  function run(scopes, tonEls, calls) {
    const logs = [];
    const doc = { querySelectorAll: function (q) { if (q === '.CKgc1d[data-scope-id]') return scopes; if (q === '.tonYlb') return tonEls; return []; }, createElement: function () { return { textContent: '' }; }, head: { appendChild: function () {} }, documentElement: {} };
    const sb = { document: doc, fuLog: function (c, d) { logs.push(c + ' ' + (d === undefined ? '' : d)); }, Math: Math, String: String, Array: Array, Object: Object };
    sb.window = sb;
    const ctx = vm.createContext(sb);
    vm.runInContext(eSrc + '\nfor (var zi = 0; zi < ' + calls + '; zi++) zlFuEntrance();', ctx);
    return logs;
  }
  const ANIM = 'animation=fade-in-new-response 150ms cubic-bezier(0.3,0,0.8,0.15)';
  const t0a = mkE(); t0a.nm = '.tonYlb'; const s1a = mkE(); s1a.parent = t0a; const s2a = mkE();
  const la = run([s1a, s2a], [t0a], 2);
  check('ENT1-fallback-wit-once', la.filter(function (l) { return l.indexOf('entrance fade-fallback CKgc1d tonYlb=0') >= 0; }).length === 1);
  check('ENT1-fallback-anim', s2a.ops.indexOf(ANIM) >= 0);
  check('ENT1-first-scope-untouched', s1a.ops.length === 0);
  const t0b = mkE(); t0b.nm = '.tonYlb'; const s1b = mkE(); s1b.parent = t0b; const s2b = mkE(); s2b.parent = t0b;
  const lb = run([s1b, s2b], [t0b], 2);
  check('ENT2-skip-first-wit-once', lb.filter(function (l) { return l.indexOf('entrance skip first') >= 0; }).length === 1);
  check('ENT2-skip-no-anim', s2b.ops.length === 0 && s1b.ops.length === 0);
  const t0c = mkE(); t0c.nm = '.tonYlb'; const s1c = mkE(); s1c.parent = t0c;
  const lc = run([s1c], [t0c], 1);
  check('ENT3-single-first-wrap-silent', lc.length === 0);
  const s1d = mkE();
  const ld = run([s1d], [], 1);
  check('ENT3-solo-no-wrap-silent', ld.length === 0 && s1d.ops.length === 0);
  const t0e = mkE(); t0e.nm = '.tonYlb'; const t1e = mkE(); t1e.nm = '.tonYlb'; const s1e = mkE(); s1e.parent = t0e; const s2e = mkE(); s2e.parent = t1e;
  const le = run([s1e, s2e], [t0e, t1e], 2);
  check('ENT4-tonylb-wit-once', le.filter(function (l) { return l.indexOf('entrance fade-in-new-response tonYlb=1') >= 0; }).length === 1);
  check('ENT4-tonylb-anim', t1e.ops.indexOf(ANIM) >= 0 && t1e.__zlFuE === 1 && t0e.ops.length === 0);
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

/* ---------- N smoke: the case n force condition with the r136 same search judgment, decision table on the exact shipped text ---------- */
function nSmoke() {
  const ns = out.indexOf('/* r133: the page realm survives');
  const ne = out.indexOf('});', ns) + 3;
  if (ns < 0 || ne <= ns + 3) { console.log('BUILDER FAIL: N extract anchors'); process.exit(1); }
  const nSrc = out.slice(ns, ne);
  if (nSrc.indexOf('force: !(dnavG') < 0 || nSrc.indexOf('var dnavU') < 0 || nSrc.indexOf('zlSameSearch') < 0) { console.log('BUILDER FAIL: N extract content'); process.exit(1); }
  const zs = out.indexOf('function zlSameSearch(');
  const ze = out.indexOf('async function navigate(', zs);
  if (zs < 0 || ze <= zs) { console.log('BUILDER FAIL: zlSameSearch extract'); process.exit(1); }
  const zSrc = out.slice(zs, ze);
  const U = 'https://www.google.com/search?q=airbus&udm=50';
  function nrun(d, zb, tabUrl) {
    const got = [];
    const sb = { d: d, zb: zb, tab: { url: tabUrl }, navigate: function (t, u, o) { got.push({ u: u, force: !!(o && o.force), m: o && o.method, b: o && o.body }); }, String: String };
    sb.window = sb;
    vm.runInContext(zSrc + '\n' + nSrc, vm.createContext(sb));
    return got;
  }
  const g1 = nrun({ u: U }, undefined, U);
  check('N1-bodyless-get-same-url-throttled', g1.length === 1 && g1[0].force === false && g1[0].m === undefined);
  const g2 = nrun({ u: U, m: 'POST' }, 'b=1', U);
  check('N2-post-same-url-forced', g2.length === 1 && g2[0].force === true && g2[0].m === 'POST' && g2[0].b === 'b=1');
  const g3 = nrun({ u: U }, undefined, 'https://www.google.com/');
  check('N3-get-new-url-forced', g3.length === 1 && g3[0].force === true);
  const g4 = nrun({ u: U, m: 'GET' }, 'x=1', U);
  check('N4-get-same-url-with-body-forced', g4.length === 1 && g4[0].force === true && g4[0].b === 'x=1');
  const g5 = nrun({ u: U, m: 'get' }, undefined, U);
  check('N5-lowercase-get-throttled', g5.length === 1 && g5[0].force === false);
  const UB = U + '&sclient=gws-wiz-modeless&aep=107&cs=1&sei=DxoNa7';
  const g6 = nrun({ u: UB }, undefined, U);
  check('N6-same-search-shape-throttled', g6.length === 1 && g6[0].force === false);
  const zf = vm.runInContext('(' + zSrc.trim() + ')', vm.createContext({}));
  check('Z1-same-url', zf(U, U) === true);
  check('Z2-shape-tail', zf(U, UB) === true);
  check('Z3-diff-q', zf(U, 'https://www.google.com/search?q=boeing&udm=50') === false);
  check('Z4-diff-path', zf(U, 'https://www.google.com/sorry/index?continue=https%3A%2F%2Fwww.google.com%2Fsearch') === false);
  check('Z5-no-q-pair', zf('https://www.google.com/?aep=1', 'https://www.google.com/?cs=2') === true);
  check('Z6-q-vs-no-q', zf(U, 'https://www.google.com/search?udm=50') === false);
}

/* ---------- T smoke: the same page throttle with the r136 shape compare, decision table on the exact shipped line ---------- */
function tSmoke() {
  const ts = out.indexOf('if (!o.force && (t.url === url || zlSameSearch(t.url, url))');
  const te = out.indexOf('*/', ts) + 2;
  if (ts < 0 || te <= ts + 2) { console.log('BUILDER FAIL: T extract anchors'); process.exit(1); }
  const tSrc = out.slice(ts, te);
  if (tSrc.indexOf('same-page throttled') < 0 || tSrc.indexOf('zlSameSearch') < 0) { console.log('BUILDER FAIL: T extract content'); process.exit(1); }
  const zs = out.indexOf('function zlSameSearch(');
  const ze = out.indexOf('async function navigate(', zs);
  const zSrc = out.slice(zs, ze);
  const NOW = 5000000;
  function trun(o, t, url) {
    const logs = [];
    const ctx = vm.createContext({});
    const zf = vm.runInContext('(' + zSrc.trim() + ')', ctx);
    const fn = vm.runInContext('(function (o, t, url, zlLog, Date, String, zlSameSearch) {\n' + tSrc + '\nreturn 1;\n})', ctx);
    const r = fn(o, t, url, function (c, dd) { logs.push(c + ' ' + dd); }, { now: function () { return NOW; } }, String, zf);
    return { logs: logs, passed: r === 1 };
  }
  const t1 = trun({ force: false }, { url: 'u1', lastNav: NOW - 1000 }, 'u1');
  check('T1-throttled-logs-age', t1.logs.length === 1 && t1.logs[0] === 'nav same-page throttled u1 age=1000' && t1.passed === false);
  const t2 = trun({ force: true }, { url: 'u1', lastNav: NOW - 1000 }, 'u1');
  check('T2-forced-passes-throttle', t2.logs.length === 0 && t2.passed === true);
  const t3 = trun({ force: false }, { url: 'u1', lastNav: NOW - 1000 }, 'u2');
  check('T3-different-url-passes', t3.logs.length === 0 && t3.passed === true);
  const t4 = trun({ force: false }, { url: 'u1', lastNav: NOW - 20000 }, 'u1');
  check('T4-old-age-passes', t4.logs.length === 0 && t4.passed === true);
  const UA = 'https://www.google.com/search?q=Free+local+events&udm=50';
  const t5 = trun({ force: false }, { url: UA, lastNav: NOW - 600 }, UA + '&sclient=gws-wiz-modeless&aep=107&cs=1&sei=DxoNa7');
  check('T5-shape-dupe-throttled', t5.logs.length === 1 && t5.logs[0].indexOf('nav same-page throttled ' + UA + '&') === 0 && t5.logs[0].indexOf('age=600') >= 0 && t5.passed === false);
  const t6 = trun({ force: false }, { url: UA, lastNav: NOW - 1000 }, 'https://www.google.com/search?q=boeing&udm=50');
  check('T6-new-search-passes', t6.logs.length === 0 && t6.passed === true);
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
  check('H-headers', (H.reqso[1] || {}).headers && H.reqso[1].headers['x-dos-behavior'] === 'Embed' && H.reqso[1].headers['x-sg-e'] === '1,isrpe=1,hcs=1');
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
  const R1 = mkHarness({ thread: true, srtst: true, elrc: true, mstk: true, folifBody: RAW1, turn: true });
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
  check('R1-post-dump', R1.has('fu-sclif-post scrollH=1058 clientH=625 scopes=1 tc=CKgc1d st=0 dz=0 cb=0 rhc=0 rhli=0 rhid=0 rhclamp=0'));
  check('R1-post-dump-kick', R1.has('tc=CKgc1d st=0 dz=0 cb=0'));
  check('R1-entrance', R1.has('entrance fade-in-new-response tonYlb=1'));
  check('R1-entrance-anim', (R1.tonEl.styleOps || []).some(function (w) { return w === 'animation=fade-in-new-response 150ms cubic-bezier(0.3,0,0.8,0.15)'; }));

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

  /* W1: r134 one-shot turn tree -> nested decls resolve in place, the turn scope assembles and enters the thread host whole */
  const W1 = mkHarness({ thread: true, srtst: true, elrc: true, mstk: true, folifBody: RAW8 });
  await W1.sandbox.fetch(FOLWR_URL, {});
  await drain();
  W1.input('gg');
  W1.enter();
  await drain(); await drain(); await drain(); await drain();
  const ts1 = (W1.tonEl.kids || []).find(function (k) { return k.nodeType === 1 && k.getAttribute && k.getAttribute('data-scope-id') === 'T2'; });
  check('W1-turn-appended', !!ts1);
  check('W1-cards-assembled', !!ts1 && treeText(ts1, '').indexOf('card five') >= 0 && treeText(ts1, '').indexOf('card six') >= 0);
  const c5 = ts1 ? findAttrs(ts1, 'data-container-id', '5') : null;
  const c6 = ts1 ? findAttrs(ts1, 'data-container-id', '6') : null;
  check('W1-nested-decls-filled', !!c5 && treeText(c5, '').indexOf('card five') >= 0 && !!c6 && treeText(c6, '').indexOf('card six') >= 0);
  check('W1-move-decl', W1.has('fu-sclif-move t=5 dst=decl kids=1') && W1.has('fu-sclif-move t=6 dst=decl kids=1'));
  check('W1-no-pend', W1.has('fu-sclif-pend pend=0 resolved=0 host=0'));
  check('W1-tree-wit', W1.has('fu-sclif-tree scopes=0 maincols=0'));
  check('W1-raw-ok', W1.has('ok raw put=') && W1.posts.length === 0);

  /* W2: a still pending wrapper holds the turn back, flush dumps only the orphan to the thread host */
  const W2 = mkHarness({ thread: true, srtst: true, elrc: true, mstk: true, folifBody: RAW9 });
  await W2.sandbox.fetch(FOLWR_URL, {});
  await drain();
  W2.input('gg');
  W2.enter();
  await drain(); await drain(); await drain(); await drain();
  const ts2 = (W2.tonEl.kids || []).find(function (k) { return k.nodeType === 1 && k.getAttribute && k.getAttribute('data-scope-id') === 'T3'; });
  check('W2-turn-held-back', !ts2);
  check('W2-orphan-host-dump', treeText(W2.tonEl, '').indexOf('orphan nine') >= 0);
  check('W2-pend-witness', W2.has('fu-sclif-pend pend=1 resolved=0 host=1') && W2.has('fu-sclif-move t=9 dst=pend'));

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
  rhsSmoke();
  entSmoke();

  /* E smoke: dom-vis chain capture */
  eSmoke();

  /* N smoke: the r133 case n force condition */
  nSmoke();

  /* T smoke: the r133 same-page throttle witness */
  tSmoke();

  if (failed) { console.log('BUILDER FAIL: ' + failed + ' gate(s) failed'); process.exit(1); }
  fs.writeFileSync(OUT, out);
  console.log('ALL GATES GREEN');
  console.log('WROTE ' + OUT + ' md5=' + md5(out) + ' bytes=' + Buffer.byteLength(out));
}
main().catch(function (e) { console.log('BUILDER FAIL: ' + (e && e.stack || e)); process.exit(1); });
