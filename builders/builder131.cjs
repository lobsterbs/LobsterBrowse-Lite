#!/usr/bin/env node
/* builder131.cjs: r131 over r130. THE RENDER LOOP ROUND.
 * Field verdict (ss.txt, r130 run, first fully sighted export): the follow-up
 * WORKED as a continuation. The sclwr lane fired the folwr on the harvested
 * old-thread srtst (3MB, 297 chunks), the doc-write lane painted the turn
 * into the boot thread, answer text, cards, citations rendered, and the
 * footer enabled. The ugliness the operator reported is four named things:
 * 1. ORDER: turn two landed at the THREAD TOP (its main-col paints at
 *    125,176, the boot answer's own slot) because the no-anchor placement
 *    follows the prompt bubble (__dwPromptTurn) and the r122 real-chrome
 *    oracle says a new turn stacks as the LAST thread sibling. Fix: a chunk
 *    declaring a container id the document has never seen is a NEW TURN
 *    ROOT; it diverts to a thread-end placement after the newest
 *    .CKgc1d[data-scope-id] turn scope.
 * 2. OVERLAP: the thread box kept its boot-era height while the answer
 *    overflowed it visibly - page scrollH never grew past 2203, the composer
 *    stayed painted at its boot y=501 ACROSS the answer text. The old 'anc'
 *    chain stops at clientHeight>1, so a tall-but-capping ancestor is never
 *    released. Fix: an unclamp plan entry - any ancestor whose content towers
 *    over its box (scrollHeight > clientHeight + 40) gets height:auto +
 *    max-height:none, one shot per ancestor, witness logged.
 * 3. THE FOREVER LOOP: at session end (140s) the kit still burned ~22k
 *    getBCR + ~26k getComputedStyle per 5s: the 800ms interval pass re-
 *    expanded the same 111 elements every pass because display:contents
 *    containers measure 0x0 BY SPEC and empty scaffolding shells never
 *    grow - height:auto writes can never fix them. Fix: skip contents boxes,
 *    memoize marked hosts/children by child count (a new child re-arms), and
 *    coalesce the per-chunk uncollapse + tidy timers (297 chunks each
 *    scheduled their own 1600ms pass and 1500ms tidy).
 * 4. BLINDNESS: the session-wide 25-log cap spent itself on the first
 *    burst, so all 94 later passes ran silent - and the Failed|Try again
 *    ghost text was still VISIBLE at 69s after 100+ visfix-capable passes,
 *    unexplainable because the logs were cut. Fix: the cap is per pass, the
 *    rare witnesses (unhide, reveal, visfix, dupimg, unclamp, hovbar) carry
 *    their own 10-per-pass budget, the visfix match widens to any short
 *    text naming failed/try again inside the footer family, and a
 *    visfix-scan summary line logs every pass.
 * Honest bounds, stated in the build note: the 18.2s absorption freeze is
 * parse+script bound (timer coalescing frees the thread between chunks; if
 * the next export still convicts the vessel blob, the parse lane gets its
 * own round), the empty turn scaffolding stays empty (the dead Wiz runtime
 * that would fill it cannot be replaced), and the 3.4MB of google bundles
 * parsed after the render is named and left alone this round. */

const fs = require('fs');
const crypto = require('crypto');
const vm = require('vm');

const BASE = '/tmp/lb/r130.html';
const OUT = '/tmp/lb/r131.html';
const BASE_MD5 = 'b767a790519bbfbd118c65f6ce70edd4';
function md5(s) { return crypto.createHash('md5').update(s, 'utf8').digest('hex'); }
let failed = 0;
function cnt(h, s) { return h.split(s).length - 1; }

const base = fs.readFileSync(BASE, 'utf8');
if (md5(base) !== BASE_MD5) { console.log('BUILDER FAIL: base md5 ' + md5(base)); process.exit(1); }
console.log('PASS base-md5-pin');

function needUnique(name, idx) { if (idx < 0 || base.indexOf(name) !== base.lastIndexOf(name)) { console.log('BUILDER FAIL: anchor ' + name); process.exit(1); } return idx; }

/* ---------- anchors ---------- */
const A1 = needUnique('rv-r130', base.indexOf('rv-r130'));
const A2 = needUnique('zl-ship113', base.indexOf('zl-ship113'));
const na = needUnique("+ Q + 'r130 (", base.indexOf("+ Q + 'r130 ("));
const nb = base.indexOf("' + Q + NL;", na);
if (nb < 0 || nb <= na) { console.log('BUILDER FAIL: note end'); process.exit(1); }
if (base[nb - 1] !== ')') { console.log('BUILDER FAIL: note end shape'); process.exit(1); }
const uncA = needUnique('  var __dwUncN = 0;', base.indexOf('  var __dwUncN = 0;'));
const uncB = needUnique('  /* r99.73 diag', base.indexOf('  /* r99.73 diag'));
if (!(uncA < uncB)) { console.log('BUILDER FAIL: unc window order'); process.exit(1); }
const tA = needUnique('    if (window.__dwUncT2) clearTimeout(window.__dwUncT2);', base.indexOf('    if (window.__dwUncT2) clearTimeout(window.__dwUncT2);'));
const TIMER_OLD = "    if (window.__dwUncT2) clearTimeout(window.__dwUncT2);\n    window.__dwUncT2 = setTimeout(function () {\n      try { __dwUncollapse(); } catch (x) {}\n      try {\n        if (String(html).replace(/<[^>]*>/g, '').trim().length > 200) {\n          var mc = document.querySelector('[data-container-id=\"main-col\"]') || document.querySelector('.CKgc1d');\n          if (mc) { var mr = mc.getBoundingClientRect(), se = document.scrollingElement; if (se && mr.bottom > innerHeight + 40 && se.scrollHeight > innerHeight) { var y = Math.min(se.scrollHeight, mr.bottom + window.scrollY - innerHeight + 40); if (y > window.scrollY) window.scrollTo(0, y); } }\n        }\n      } catch (x) {}\n    }, 1600);";
if (base.slice(tA, tA + TIMER_OLD.length) !== TIMER_OLD) { console.log('BUILDER FAIL: timer block shape'); process.exit(1); }
const tB = tA + TIMER_OLD.length;
const tyA = needUnique('      setTimeout(function () { __dwTidy(__dwTsc); }, 1500);', base.indexOf('      setTimeout(function () { __dwTidy(__dwTsc); }, 1500);'));
const tyB = tyA + '      setTimeout(function () { __dwTidy(__dwTsc); }, 1500);'.length;
const pA = needUnique("          else {\n            var pturn = __dwPromptTurn();", base.indexOf("          else {\n            var pturn = __dwPromptTurn();"));
const pB = pA + "          else {".length;
console.log('PASS anchors');
if (!(uncA < tA && tA < pA && pA < tyA && tyA < na)) { console.log('BUILDER FAIL: splice order'); process.exit(1); }

/* ---------- note ---------- */
const NOTE = "+ Q + 'r131 (THE R130 EXPORT FINALLY SEES AND WHAT IT SEES IS A WORKING FOLLOW UP CRUSHED BY ITS OWN RENDER LOOP: the sclwr continuation fetched three megabytes on the old thread token and the doc write lane painted the turn into the boot thread, the answer text cards and citations rendered and the footer enabled, so the conversation itself is alive; the ugliness is four named things: one, turn two landed at the thread top because the no anchor placement follows the prompt bubble and the oracle says a new turn stacks as the last thread sibling, so r131 diverts a chunk that declares a container id the document has never seen to a thread end placement after the newest turn scope; two, the thread box kept its boot era height while the answer overflowed it visibly, the page scroll height never grew and the composer stayed painted across the answer text, so r131 adds an unclamp plan that releases any ancestor whose content towers over its box, one shot per ancestor, witnessed; three, the kit burned twenty two thousand getBCR and twenty six thousand getComputedStyle calls per five seconds at session end because the interval pass re expanded the same one hundred eleven elements every eight hundred milliseconds, display contents containers measure zero by spec and empty scaffolding shells never grow, so r131 skips contents boxes and memoizes marked hosts and children by child count, and coalesces the per chunk uncollapse and tidy timers that had piled up one per streamed chunk; four, the session wide twenty five log cap spent itself on the first burst and every later pass ran blind, so the cap is now per pass and the rare witnesses (unhide, reveal, visfix, dupimg, unclamp, hovbar) carry their own budget that the noisy expand logs can never crowd out, the visfix match widens to any short text naming failed or try again inside the footer family with a scan summary line every pass; the freezes are named but only partly ours: the eighteen point two second stall was the absorption of three megabytes in two hundred ninety seven chunks with the main thread never idling, the timer coalescing should let the browser paint between chunks, if the next export still convicts the vessel blob the parse and script lane gets its own round; the empty turn scaffolding stays honestly empty, the dead wiz runtime that would fill it cannot be replaced; the post answer jank from three point four megabytes of google bundles parsed after the render is named and left alone this round; next export read order: doc-write-prompt thread-end, dw-uncollapse unclamp and visfix-scan and reveal lines, dw-after and dw-page scroll growth, the composer rect in the fu-dump lines, f-stall and f-longtask with attributions, then f-dom-vis for the failed try again verdict)";

/* ---------- new uncollapse pass ---------- */
const NEWDW = `  var __dwUncN = 0;
  var __dwUncollapse = function () {
    var uflush = window.__dwFlushPass ? 1 : 0; /* r129: the streaming flush raises the log caps for one pass so the next export sees what the flush pass did */
    window.__dwFlushPass = 0;
    if (lbx('nouncollapse')) return; /* r99.67 bisect: #lbx=nouncollapse turns off the r99.65/r99.66 collapsed-box expansion */
    try {
      var roots = document.querySelectorAll('[data-container-id="main-col"]'); /* r131: every turn owns a main col container and the r130 field run rendered turn two under a second one, so the old first match root never saw the newest turn */
      if (!roots.length) { var rck = document.querySelectorAll('.CKgc1d'); if (rck.length) roots = [rck[0]]; }
      if (!roots.length) return;
      var all = [], n = 0;
      for (var rr = 0; rr < roots.length && rr < 4; rr++) { var ra = roots[rr].querySelectorAll('div,span,section,li,ul,img'); for (var rq = 0; rq < ra.length && all.length < 6000; rq++) all.push(ra[rq]); }
      var ucap = uflush ? 220 : 25; /* r129: log cap, raised for the flush pass */
      __dwUncN = 0; /* r131: the cap is per pass. the r130 export spent the whole session budget of twenty five logs on the first burst after the stream and every one of the ninety four later passes ran blind, so the unhide reveal visfix dupimg witnesses went silent exactly where the conviction was needed */
      window.__dwRareN = {}; /* r131: rare kinds carry their own budget of ten per pass so the noisy expand logs can never crowd them out again */
      var __dwRare = function (kind) { window.__dwRareN[kind] = (window.__dwRareN[kind] || 0) + 1; return window.__dwRareN[kind] <= 10; };
      /* r129: the r128 field export convicted the eleven point nine second flush stall and the seven second boot stall on the leftover read write interleaving: the r128 batching covered the host rect reads and the display none reads, but the apply phase still read rects and computed styles between every write, descendant stacks per host, ancestor chains, sibling display lookups, and each read after a write forces a full style recalc plus layout at ten to fourteen ms on the freshly mutated dom. r129 makes the whole pass strict two phase: every read and every decision runs first into write plans, then all writes apply, then the deferred logs read their post state once. */
      var hosts = document.querySelectorAll('[data-target-container-id],[data-container-id]'); var __dwPendH = []; /* r128: measure-then-apply, the r127 export convicted the seven second boot stall on this pass reading up to three hundred host rects at seven to twenty six ms each on the four core chromebook interleaved with expansion writes, so the reads now run first and the writes apply from the batch */ /* r99.79: the real attributes - div[c] in the logs is only __dwName shorthand, so the r99.78 pass matched nothing */
      for (var hi = 0; hi < hosts.length && hi < 300; hi++) {
        var h0 = hosts[hi];
        if (h0.__zlDup) continue; /* r99.82: do not skip __zlU hosts - a host marked by an earlier rule that still measures 0 must be retried (r99.81 export: dw-after still showed t6v=1100x0 though host-expand ran) */
        if (h0.__zlU && h0.__zlKC === h0.childElementCount) continue; /* r131: the r130 export convicted the forever loop - the interval pass re expanded the same one hundred eleven elements every eight hundred ms for over seventy seconds, twenty two thousand getBCR calls per five seconds at session end; a marked host whose child count has not moved is done, a new child re arms it */
        if (!(h0.closest && (h0.closest('[data-container-id]') || h0.closest('.CKgc1d')))) continue; /* r99.79: any host ancestor counts */
        if (h0.closest('[role="dialog"],g-dialog,[aria-hidden="true"]')) continue;
        if (h0.childElementCount < 1) continue;
        var hcs = getComputedStyle(h0);
        if (hcs.display === 'contents') continue; /* r131: a contents box has no rect by spec, the height auto write is meaningless on it, and the r130 loop burned a read plus five writes on every such host on every pass */
        var hr = h0.getBoundingClientRect();
        if (hr.height >= 4) continue;
        __dwPendH.push([h0, hr, hcs]);
      }
      var __dwPendD = []; /* r129: descendant candidates of pending hosts, measured before any write */
      for (var pd = 0; pd < __dwPendH.length; pd++) {
        var h0d = __dwPendH[pd][0];
        var stack = [h0d], steps = 0;
        while (stack.length && steps < 60) {
          var d0 = stack.pop(); steps++;
          var dk = d0.children;
          for (var ci = 0; ci < dk.length && ci < 12; ci++) {
            var c0 = dk[ci];
            if (c0.__zlDup) continue; /* r99.82: rect check below makes this idempotent */
            if (c0.__zlU && c0.__zlKC === c0.childElementCount) continue; /* r131: same memo as the host scan */
            if (c0.closest && c0.closest('[role="dialog"],g-dialog,[aria-hidden="true"]')) continue;
            var cr = c0.getBoundingClientRect(), cc = getComputedStyle(c0);
            if (cc.display === 'contents') continue; /* r131: contents boxes measure zero by spec, not a collapse */
            if (cr.height >= 4 && cr.width >= 4) continue;
            __dwPendD.push([c0, cr, cc]);
            stack.push(c0);
          }
        }
      }
      for (var pj = 0; pj < __dwPendH.length; pj++) {
        var h0 = __dwPendH[pj][0], hr = __dwPendH[pj][1], hc = __dwPendH[pj][2];
        if (hc.display === 'none') h0.style.setProperty('display', 'block', 'important');
        h0.style.setProperty('height', 'auto', 'important'); h0.style.setProperty('max-height', 'none', 'important'); h0.style.setProperty('width', 'auto', 'important'); h0.style.setProperty('max-width', '100%', 'important');
        if (hc.overflowY !== 'visible') h0.style.setProperty('overflow', 'visible', 'important');
        h0.__zlU = 1; h0.__zlKC = h0.childElementCount; n++;
        if (__dwUncN < ucap) { __dwUncN++; try { flog('dw-uncollapse', 'host-expand ' + __dwName(h0) + ' c=' + String(h0.getAttribute('data-target-container-id') || h0.getAttribute('data-container-id') || '').slice(0, 14) + ' was=' + Math.round(hr.width) + 'x' + Math.round(hr.height)); } catch (x) {} }
      }
      for (var dj = 0; dj < __dwPendD.length; dj++) {
        var c0 = __dwPendD[dj][0], cr = __dwPendD[dj][1], cc = __dwPendD[dj][2];
        if (cc.display === 'none') c0.style.setProperty('display', 'block', 'important');
        c0.style.setProperty('height', 'auto', 'important'); c0.style.setProperty('max-height', 'none', 'important'); c0.style.setProperty('width', 'auto', 'important'); c0.style.setProperty('max-width', '100%', 'important');
        if (cc.overflowY !== 'visible') c0.style.setProperty('overflow', 'visible', 'important');
        c0.__zlU = 1; c0.__zlKC = c0.childElementCount; n++;
      }
      /* r99.78: duplicate inline image cards - the same long data: src rendered twice (r99.77 export: IMG.fTKVIc 652x456 twice, same srcLen=24318); hide all but the first visible instance */
      var seenImg = {}, __dwPlan = [], __dwLogQ = [], __dwHovCss = 0;
      var allImgs = document.querySelectorAll('img');
      for (var ii = 0; ii < allImgs.length && ii < 400; ii++) {
        var im0 = allImgs[ii];
        if (im0.closest && im0.closest('[role="dialog"],g-dialog,[aria-hidden="true"]')) continue; /* r99.80: document-wide - the image card chain (DIV.PwvzCf...SPAN.Mr0eg) has no container-id/CKgc1d ancestor */
        var src0 = im0.getAttribute('src') || '';
        if (src0.length < 4000) continue; /* r99.82: a 4KB+ src is an inline payload regardless of scheme */
        if (seenImg[src0]) { if (!im0.__zlDup && im0.getClientRects().length) __dwPlan.push(['dupimg', im0]); }
        else seenImg[src0] = 1;
      }
      var __dwRt = function (x) { for (var qt = 0; qt < roots.length; qt++) if (roots[qt] === x) return true; return false; }; /* r131: the ancestor chains stop at any reply root */
      var __dwPendU = []; /* r128: measure-then-apply for the display none unhide lane, the reads run in the for pass and the writes apply from the plan after it */
      for (var i = 0; i < all.length && i < 6000; i++) {
        var e = all[i];
        if (e.__zlU || e.__zlDup) continue; /* r99.78: dup-hidden images stay hidden */
        if (!e.getClientRects().length) { __dwPendU.push(e); continue; }
        /* r99.77: a zero-width but tall box inside the reply root is a char-wrapped blank wall (r99.76 export: DIV.AHmQrc 0x6429 sh=6429 inside main-col) - reset its width so the content unwraps */
        if (e.offsetWidth < 8 && e.scrollHeight >= 400 && e.closest && (e.closest('.CKgc1d') || e.closest('[data-container-id="main-col"]'))) {
          var cw = getComputedStyle(e);
          if (cw.display !== 'none' && cw.position !== 'absolute' && cw.position !== 'fixed' && (!cw.cssFloat || cw.cssFloat === 'none')) {
            __dwPlan.push(['unwrap', e, e.scrollHeight, cw.overflowY !== 'visible']);
            continue;
          }
        }
        if (e.clientHeight > 1 || e.scrollHeight < 8) continue;
        var cs = getComputedStyle(e);
        /* r99.72: inside the AI reply, a collapsed item that holds real content (e.g. li.Z1qcYe > .yhAwj > .AHmQrc, 0x2964) must be expanded too, even when zero-width or overflow:clip - otherwise it stays invisible or, when the clip does not hold, becomes the blank scroll column */
        var repItem = !!(e.closest && (e.closest('.CKgc1d') || e.closest('ul.XSq4R') || e.closest('[data-container-id="main-col"]'))) && e.scrollHeight >= 40 && String(e.textContent || '').trim().length >= 20;
        /* r99.73: a loaded image counts as real content too (carousel slides hold only an img) */
        var imgRep = e.tagName === 'IMG' ? (e.complete && e.naturalWidth > 0) : !!Array.prototype.filter.call(e.querySelectorAll('img'), function (im) { return im.complete && im.naturalWidth > 0; }).length;
        var contentful = repItem || imgRep;
        if ((cs.display !== 'block' && cs.display !== 'flow-root' && !(contentful && (cs.display === 'flex' || cs.display === 'grid'))) || cs.position === 'absolute' || cs.position === 'fixed' || (cs.cssFloat && cs.cssFloat !== 'none')) continue;
        if (cs.overflowY !== 'visible' && !contentful) continue;
        /* r99.66: zero-width means Google collapsed the whole item (wrapper-only LI); expanding inside it only makes a clipped 2964px char-wrapped column. Retry later, do not mark. r99.72/r99.73: content-bearing reply items are expanded anyway (with width reset, so no char-wrap). */
        if (e.offsetWidth < 8 && !contentful) continue;
        /* a collapsed box that holds only buttons (copy, share, thumbs) is a hover toolbar: keep it hidden until the text above it is hovered */
        if (e.querySelector('button') && !String(e.innerText || '').trim()) {
          if (!document.getElementById('zl-hovbar-css')) __dwHovCss = 1;
          __dwPlan.push(['hovbar', e]);
          continue;
        }
        /* r99.68: reset width as well - a collapsed box with a tiny (but >= 8px) width, expanded to height auto alone, char-wraps its content into a multi-thousand-pixel column (the AI Mode blank scroll area) */
        __dwPlan.push(['expand', e, e.scrollHeight, cs.overflowY === 'clip' || (contentful && cs.overflowY === 'hidden'), imgRep]);
        /* r99.73: expanding a child under a still-collapsed clipping ancestor leaves it invisible (r99.72 export: LI scrollH=132 now=0) - expand the ancestor chain as well */
        var p = e.parentElement, g = 0;
        while (p && !__dwRt(p) && p !== document.body && p.nodeType === 1 && g++ < 14) {
          var pcs = getComputedStyle(p);
          if (pcs.display === 'none') { if (!contentful) break; }
          else if (p.clientHeight > 1 || p.scrollHeight < 8) break;
          if (pcs.position === 'fixed') break;
          __dwPlan.push(['anc', p, pcs.display === 'none' ? 1 : 0, pcs.overflowY !== 'visible', p.scrollHeight]);
          p = p.parentElement;
        }
      }
      /* r99.73: display:none boxes have no client rects, so the old filter never reached them - the AI Mode carousel slides stayed hidden. Unhide content-bearing boxes inside the reply root (never dialogs, menus, aria-hidden or button-only bars). r129: the decisions moved into the measure phase. */
      for (var pu = 0; pu < __dwPendU.length; pu++) {
        var e = __dwPendU[pu];
        var cs0 = getComputedStyle(e);
        if (cs0.display !== 'none') continue;
        if (!(e.closest && (e.closest('[data-container-id="main-col"]') || e.closest('.CKgc1d')))) continue;
        if (e.closest && e.closest('[role="dialog"],g-dialog,[aria-hidden="true"]')) continue;
        if (e.querySelector('button') && !String(e.textContent || '').trim()) continue;
        var hasImg0 = e.tagName === 'IMG' ? (e.complete && e.naturalWidth > 0) : !!Array.prototype.filter.call(e.querySelectorAll('img'), function (im) { return im.complete && im.naturalWidth > 0; }).length;
        if (!hasImg0 && String(e.textContent || '').trim().length < 20) continue;
        /* r99.74: do not force block - a pure image slide becomes inline-block so slides flow into a carousel row instead of stacking; other content copies a visible sibling's display, else block */
        var disp = 'block';
        if (hasImg0 && e.tagName !== 'IMG' && String(e.textContent || '').trim().length < 20) disp = 'inline-block';
        else { var sib = e.previousElementSibling; while (sib && !sib.getClientRects().length) sib = sib.previousElementSibling; if (!sib) { sib = e.nextElementSibling; while (sib && !sib.getClientRects().length) sib = sib.nextElementSibling; } if (sib) { var sd = getComputedStyle(sib).display; if (sd && sd !== 'none') disp = sd; } }
        __dwPlan.push(['unhide', e, disp, hasImg0]);
      }
      /* r129: the reveal mechanism is captured css - one google class hides content with opacity zero and visibility hidden, a second class owns the zero point five second transition, and the real chrome post answer dom carries neither class, so a content bearing wrapper inside the reply gets the class swap the dead wiz runtime never performs */
      try {
        var rvEls = document.querySelectorAll('.Ixq11d');
        for (var rv = 0; rv < rvEls.length && rv < 80; rv++) {
          var rw0 = rvEls[rv];
          if (rw0.__zlU || rw0.__zlDup) continue;
          if (!(rw0.closest && (rw0.closest('[data-container-id="main-col"]') || rw0.closest('.CKgc1d')))) continue;
          var rTx = String(rw0.textContent || '').trim();
          var rIm = !!Array.prototype.filter.call(rw0.querySelectorAll('img'), function (im) { return im.complete && im.naturalWidth > 0; }).length;
          if (rTx.length < 20 && !rIm) continue;
          __dwPlan.push(['reveal', rw0, rTx.length]);
        }
      } catch (eRv) {}
      /* r129: the stale failed and try again footer texts - the real chrome domcap oracle shows healthy turn footers carry no such visible text, so short text matches inside the footer family get hidden, witness logged. r131: the r130 export still saw the failed try again text visible at sixty nine seconds after a hundred plus passes and the exact four variant match never fired, so any text of sixty chars or less that names failed or try again inside the footer family hides, still never anything that holds a button */
      var fwCnt = 0, __dwVisHid = 0;
      try {
        var fwEls = document.querySelectorAll('div.DBd2Wb');
        fwCnt = fwEls.length;
        for (var fw = 0; fw < fwEls.length && fw < 12; fw++) {
          var fwKids = fwEls[fw].querySelectorAll('div,span,button');
          for (var fk = 0; fk < fwKids.length && fk < 200; fk++) {
            var fe = fwKids[fk];
            if (fe.__zlU || fe.__zlDup) continue;
            if (fe.querySelector && fe.querySelector('button')) continue;
            var ftx = String(fe.textContent || '').replace(/\\s+/g, ' ').trim().toLowerCase();
            if (ftx.length > 60 || (ftx.indexOf('failed') < 0 && ftx.indexOf('try again') < 0)) continue;
            __dwPlan.push(['visfix', fe, ftx]);
          }
        }
      } catch (eFw) {}
      /* r131: the r130 export convicted the frozen layout - the thread kept its boot era height while the answer overflowed it visibly, the page scroll height never grew and the composer stayed painted across the answer text, because every ancestor that had SOME height looked fine to the old collapsed item chain that stops at clientHeight greater than one. An ancestor whose content towers over its own box is a stale cap: release it once so the flow grows and the composer and the footer move down like the real chat */
      var __dwUncN2 = 0;
      for (var ri = 0; ri < roots.length && ri < 4; ri++) {
        var p0 = roots[ri].parentElement, g0 = 0;
        while (p0 && p0.nodeType === 1 && p0 !== document.body && p0 !== document.documentElement && g0++ < 14) {
          if (!p0.__zlUC) {
            var sh0 = p0.scrollHeight, ch0 = p0.clientHeight;
            if (ch0 > 40 && sh0 > ch0 + 40) { __dwPlan.push(['unclamp', p0, ch0, sh0]); p0.__zlUC = 1; if (++__dwUncN2 > 4) break; }
          }
          p0 = p0.parentElement;
        }
      }
      for (var pl = 0; pl < __dwPlan.length; pl++) {
        var pl0 = __dwPlan[pl];
        if (pl0[0] === 'unwrap') {
          var e = pl0[1];
          e.__zlU = 1; n++;
          e.style.setProperty('width', 'auto', 'important'); e.style.setProperty('max-width', '100%', 'important'); e.style.setProperty('height', 'auto', 'important');
          if (pl0[3]) e.style.setProperty('overflow', 'visible', 'important');
          if (__dwUncN < ucap) { __dwUncN++; __dwLogQ.push(['unwrap', e, pl0[2]]); }
        } else if (pl0[0] === 'hovbar') {
          var e = pl0[1];
          e.__zlU = 1; n++;
          if (__dwHovCss) { var st = document.createElement('style'); st.id = 'zl-hovbar-css'; st.textContent = '.zl-hovbar{height:0!important;overflow:hidden!important;opacity:0}*:hover>.zl-hovbar,.zl-hovbar:hover{height:auto!important;overflow:visible!important;opacity:1}'; (document.head || document.documentElement).appendChild(st); __dwHovCss = 0; }
          e.classList.add('zl-hovbar');
          if (__dwRare('hovbar')) { try { flog('dw-uncollapse', 'hover-toolbar ' + __dwName(e)); } catch (x) {} }
        } else if (pl0[0] === 'expand') {
          var e = pl0[1];
          e.__zlU = 1; n++;
          e.style.setProperty('width', 'auto', 'important'); e.style.setProperty('height', 'auto', 'important'); e.style.setProperty('max-height', 'none', 'important');
          if (pl0[3]) e.style.setProperty('overflow', 'visible', 'important');
          if (pl0[4]) { Array.prototype.forEach.call(e.tagName === 'IMG' ? [e] : e.querySelectorAll('img'), function (im) { im.style.setProperty('max-width', '100%', 'important'); im.style.setProperty('max-height', '240px', 'important'); im.style.setProperty('width', 'auto', 'important'); im.style.setProperty('height', 'auto', 'important'); }); } /* r99.74: max-height cap */
          if (__dwUncN < ucap) { __dwUncN++; __dwLogQ.push(['expand', e, pl0[2]]); }
        } else if (pl0[0] === 'anc') {
          var p = pl0[1];
          if (pl0[2]) p.style.setProperty('display', 'block', 'important');
          p.__zlU = 1;
          p.style.setProperty('width', 'auto', 'important'); p.style.setProperty('height', 'auto', 'important'); p.style.setProperty('max-height', 'none', 'important');
          if (pl0[3]) p.style.setProperty('overflow', 'visible', 'important');
          if (__dwUncN < ucap) { __dwUncN++; __dwLogQ.push(['anc', p, pl0[4]]); }
        } else if (pl0[0] === 'unhide') {
          var e = pl0[1], disp = pl0[2];
          e.style.setProperty('display', disp, 'important');
          if (disp === 'inline-block') { e.style.setProperty('width', 'auto', 'important'); e.style.setProperty('max-width', '280px', 'important'); } /* r99.76: shrink a pure image slide to its capped img so slides form a horizontal row instead of stacking full-column-width (r99.75 export: slides 652x340 inline-block at y=604 and y=772) */
          var di0 = e.tagName === 'IMG' ? [e] : Array.prototype.slice.call(e.querySelectorAll('img'));
          di0.forEach(function (im) { im.style.setProperty('max-width', '100%', 'important'); im.style.setProperty('max-height', '240px', 'important'); im.style.setProperty('width', 'auto', 'important'); im.style.setProperty('height', 'auto', 'important'); }); /* r99.74: max-height cap - r99.73 let a 2500px nat image render full-column-width and tall */
          e.__zlU = 1; n++;
          if (__dwRare('unhide')) { try { flog('dw-uncollapse', 'unhide ' + __dwName(e)); } catch (x) {} }
        } else if (pl0[0] === 'dupimg') {
          var im0 = pl0[1];
          im0.__zlDup = 1; im0.style.setProperty('display', 'none', 'important');
          if (__dwRare('dupimg')) { try { flog('dw-uncollapse', 'dup-img hidden ' + __dwName(im0)); } catch (x) {} }
        } else if (pl0[0] === 'reveal') {
          var rw1 = pl0[1];
          try { rw1.classList.remove('Ixq11d'); rw1.classList.add('WaA7fe'); } catch (eRv2) {}
          rw1.__zlU = 1; n++;
          if (__dwRare('reveal')) { try { flog('dw-uncollapse', 'reveal ' + __dwName(rw1) + ' tx=' + pl0[2]); } catch (x) {} }
        } else if (pl0[0] === 'visfix') {
          var fe2 = pl0[1];
          try { fe2.style.setProperty('display', 'none', 'important'); } catch (eFv) {}
          fe2.__zlU = 1; n++; __dwVisHid++;
          if (__dwRare('visfix')) { try { flog('dw-uncollapse', 'visfix ' + __dwName(fe2) + ' hid=' + pl0[2]); } catch (x) {} }
        } else if (pl0[0] === 'unclamp') {
          var up0 = pl0[1];
          up0.style.setProperty('height', 'auto', 'important'); up0.style.setProperty('max-height', 'none', 'important');
          up0.__zlU = 1; n++;
          if (__dwRare('unclamp')) { __dwLogQ.push(['unclamp', up0, pl0[2], pl0[3]]); }
        }
      }
      /* r129: the deferred logs read their post write state once, after every write applied */
      for (var lq = 0; lq < __dwLogQ.length; lq++) {
        var lq0 = __dwLogQ[lq];
        try {
          if (lq0[0] === 'unwrap') flog('dw-uncollapse', 'unwrap ' + __dwName(lq0[1]) + ' sh=' + lq0[2] + ' now=' + Math.round(lq0[1].getBoundingClientRect().height));
          else if (lq0[0] === 'expand') flog('dw-uncollapse', __dwName(lq0[1]) + ' scrollH=' + lq0[2] + ' now=' + Math.round(lq0[1].getBoundingClientRect().height) + ' style=' + String(lq0[1].getAttribute('style') || '').slice(0, 60));
          else if (lq0[0] === 'anc') flog('dw-uncollapse', 'anc ' + __dwName(lq0[1]) + ' sh=' + lq0[2] + ' now=' + Math.round(lq0[1].getBoundingClientRect().height));
          else if (lq0[0] === 'unclamp') flog('dw-uncollapse', 'unclamp ' + __dwName(lq0[1]) + ' was=' + lq0[2] + '/' + lq0[3] + ' now=' + lq0[1].clientHeight);
        } catch (x) {}
      }
      if (__dwRare('visummary')) { try { flog('dw-uncollapse', 'visfix-scan fw=' + fwCnt + ' hid=' + __dwVisHid); } catch (xV) {} } /* r131: a silent visfix failure can never happen again - every pass reports how many footer families it scanned and how many it hid */
      window.__dwRunN = (window.__dwRunN || 0) + 1; if ((n > 0 || window.__dwRunN % 50 === 0) && (uflush || __dwUncN < 60)) { try { var tg = document.querySelectorAll('[data-target-container-id]'); /* r99.79: real attribute */ var s2 = ''; for (var ti = 0; ti < tg.length && ti < 8; ti++) { var r2 = tg[ti].getBoundingClientRect(); s2 += String(tg[ti].getAttribute('data-target-container-id') || '').slice(0, 12) + '=' + Math.round(r2.width) + 'x' + Math.round(r2.height) + ' '; } flog('dw-after', 'n=' + n + ' tgts ' + s2); } catch (x2) {} } /* r99.76 diag: reply-target rects after each uncollapse run, to see whether a follow-up write landed visible */
    } catch (x) {}
  };
`;

/* ---------- timer coalescing ---------- */
const TIMER = "    if (!window.__dwUncT2) window.__dwUncT2 = setTimeout(function () { /* r131: one pending pass, not one per chunk - the r130 export convicted the pileup, every streamed chunk scheduled its own sixteen hundred ms pass and two hundred ninety seven timers fired across the absorption window into the frozen main thread */\n      window.__dwUncT2 = 0;\n      try { __dwUncollapse(); } catch (x) {}\n      try {\n        if (String(html).replace(/<[^>]*>/g, '').trim().length > 200) {\n          var mc = document.querySelector('[data-container-id=\"main-col\"]') || document.querySelector('.CKgc1d');\n          if (mc) { var mr = mc.getBoundingClientRect(), se = document.scrollingElement; if (se && mr.bottom > innerHeight + 40 && se.scrollHeight > innerHeight) { var y = Math.min(se.scrollHeight, mr.bottom + window.scrollY - innerHeight + 40); if (y > window.scrollY) window.scrollTo(0, y); } }\n        }\n      } catch (x) {}\n    }, 1600);";

/* ---------- tidy timer coalescing ---------- */
const TIDY = "      if (!window.__dwTidyT) window.__dwTidyT = setTimeout(function () { window.__dwTidyT = 0; try { __dwTidy(__dwTsc); } catch (xT) {} }, 1500); /* r131: same single slot rule as the uncollapse timer, the per chunk tidy timers piled up the same way */";

/* ---------- thread-end placement ---------- */
const PLACE = `          else if ((function () {
            /* r131: thread end placement. the r130 export convicted the prompt bubble anchor: turn two landed at the thread top, above turn one, and the r122 real chrome oracle says every new turn stacks as the LAST thread sibling. a chunk that declares a container id the document has never seen is a new turn root: it goes after the newest turn scope */
            try {
              var c0 = frag.querySelector('[data-container-id]'); if (!c0) return false;
              var cid = String(c0.getAttribute('data-container-id') || ''); if (!cid || cid === 'main-col' || document.querySelector('[data-container-id="' + cid + '"]')) return false;
              var ts = document.querySelectorAll('.CKgc1d[data-scope-id]'); if (!ts.length) return false;
              var lt = ts[ts.length - 1];
              if (__dwI < 40) { __dwI++; try { flog('doc-write-prompt', 'thread-end ' + cid + ' after ' + __dwName(lt).slice(0, 60)); } catch (x) {} }
              lt.parentElement.insertBefore(frag, lt.nextSibling); __dwColEl = lt.parentElement; paths.push('thread-end');
              return true;
            } catch (x) { return false; }
          })()) { /* r131: placed at thread end, the oracle sibling order */ }
          else {`;

/* ---------- splices ---------- */
const applied = [];
applied.push([A1, A1 + 7, 'rv-r131']);
applied.push([A2, A2 + 10, 'zl-ship114']);
applied.push([uncA, uncB, NEWDW]);
applied.push([tA, tB, TIMER]);
applied.push([pA, pB + 1, PLACE]);
applied.push([tyA, tyB, TIDY]);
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
  ['tok-rv-r131', cnt(out, 'rv-r131') === 1, cnt(out, 'rv-r131')],
  ['tok-rv-r130-gone', cnt(out, 'rv-r130') === 0, cnt(out, 'rv-r130')],
  ['tok-ship114', cnt(out, 'zl-ship114') === 1, cnt(out, 'zl-ship114')],
  ['tok-ship113-gone', cnt(out, 'zl-ship113') === 0, cnt(out, 'zl-ship113')],
  /* the thread-end placement */
  ['tok-thread-end', cnt(out, 'thread-end') === 3, cnt(out, 'thread-end')],
  ['tok-scope-lookup', cnt(out, '.CKgc1d[data-scope-id]') === 1, cnt(out, '.CKgc1d[data-scope-id]')],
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
  ['tok-visfix-wide', cnt(out, 'ftx.length > 60') === 1 && cnt(out, "ftx.indexOf('failed') < 0 && ftx.indexOf('try again') < 0") === 1, 'len=' + cnt(out, 'ftx.length > 60') + ' idx=' + cnt(out, "ftx.indexOf('failed') < 0 && ftx.indexOf('try again') < 0")],
  ['tok-rare-budget', cnt(out, '__dwRare') === 12, cnt(out, '__dwRare')],
  ['tok-uncn-perpass', cnt(out, '__dwUncN = 0;') === 2, cnt(out, '__dwUncN = 0;')],
  ['tok-multiroot', cnt(out, 'var roots = document.querySelectorAll') === 1 && cnt(out, 'i < all.length && i < 6000') === 1 && cnt(out, 'i < 4000') === 0, 'roots=' + cnt(out, 'var roots = document.querySelectorAll') + ' cap=' + cnt(out, 'i < all.length && i < 6000') + ' oldcap=' + cnt(out, 'i < 4000')],
  ['tok-rootchain', cnt(out, '__dwRt') === 2, cnt(out, '__dwRt')],
  ['tok-visummary', cnt(out, "if (__dwRare('visummary'))") === 1, cnt(out, "if (__dwRare('visummary'))")],
  ['tok-vishid', cnt(out, '__dwVisHid') === 3, cnt(out, '__dwVisHid')],
  /* r129/r130 shipped state, preserved */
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
  ['tok-dwlog-11', cnt(out, "flog('dw-uncollapse'") === 11, cnt(out, "flog('dw-uncollapse'")],
  ['tok-hovbar-parity', cnt(out, 'zl-hovbar') === cnt(base, 'zl-hovbar'), cnt(out, 'zl-hovbar') + ' base=' + cnt(base, 'zl-hovbar')],
  ['tok-ixq', cnt(out, 'Ixq11d') === 3, cnt(out, 'Ixq11d')],
  ['tok-waa', cnt(out, 'WaA7fe') === 2, cnt(out, 'WaA7fe')],
  ['tok-dbd-parity', cnt(out, 'DBd2Wb') === cnt(base, 'DBd2Wb'), cnt(out, 'DBd2Wb') + ' base=' + cnt(base, 'DBd2Wb')],
  ['tok-reveal-log', cnt(out, "'reveal '") === 1, cnt(out, "'reveal '")],
  ['tok-visfix-plan', cnt(out, "['visfix', fe, ftx]") === 1, cnt(out, "['visfix', fe, ftx]")],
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
  ['tok-sclwr-harvest', cnt(out, "fuLog('fu-sclwr-harvest'") === 1, cnt(out, "fuLog('fu-sclwr-harvest'")],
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
  const fwrap = SNode('fwrap', {});
  fwrap.querySelectorAll = function (q) { if (q === 'div,span,button') return [span1, span2, span3]; return []; };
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
  const p1 = phaseProof(order, ['im2', 'eU', 'eX', 'span1', 'span2', 'capN'], ['im2', 'eU', 'eV', 'eX', 'eH'], 0);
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
  check('DW1-visfix-wide', span1.writes.some(function (w) { return w.indexOf('display=none') === 0; }) && span2.writes.some(function (w) { return w.indexOf('display=none') === 0; }) && span3.writes.length === 0);
  check('DW1-visfix-flogs', flogs.some(function (l) { return l.indexOf('hid=failed. something went wrong') >= 0; }) && flogs.some(function (l) { return l.indexOf('hid=try again') >= 0; }));
  /* unclamp */
  check('DW1-unclamp-applied', capN.writes.some(function (w) { return w.indexOf('height=auto') === 0; }) && capN.writes.some(function (w) { return w.indexOf('max-height=none') === 0; }) && capN.__zlUC === 1);
  check('DW1-unclamp-flog', flogs.some(function (l) { return l.indexOf('unclamp ') >= 0 && l.indexOf('was=300/900') >= 0; }));
  /* summary + after */
  check('DW1-visfix-scan', flogs.some(function (l) { return l.indexOf('visfix-scan fw=1 hid=2') >= 0; }));
  check('DW1-dw-after', flogs.some(function (l) { return l.indexOf('dw-after n=') >= 0; }));
  const snap = { hB: hB.writes.length, hD: hD.writes.length, hE1: hE[0].writes.length, hE26: hE[25].writes.length, kZ: kZ.writes.length, capN: capN.writes.length, s1: span1.writes.length, s2: span2.writes.length, s3: span3.writes.length, uncl: flogs.filter(function (l) { return l.indexOf('unclamp ') >= 0; }).length, vsc: flogs.filter(function (l) { return l.indexOf('visfix-scan') >= 0; }).length };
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
  check('DW2-visfix-memo', span1.writes.length === snap.s1 && span2.writes.length === snap.s2 && span3.writes.length === snap.s3);
  check('DW2-new-expand', eY.writes.some(function (w) { return w.indexOf('width=auto') === 0; }) && eY.__zlU === 1);
  check('DW2-memo-skips-have-no-read', !hasRead(ord2, 'hD') && !hasRead(ord2, 'hE1') && !hasRead(ord2, 'hE26') && !hasRead(ord2, 'kZ'));
  check('DW2-contents-still-skipped', hC.writes.length === 0 && !hasRead(ord2, 'hC'));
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
