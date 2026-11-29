#!/usr/bin/env node
/* builder127.cjs: r127 over r126. THE STREAMING RAW ROUTE.
 * Field verdict (xx.txt, r126 run): follow-up works 2/2 same-conversation, but the
 * 460KB first answer blocked the frame 14.57s in ONE task (LoAF: Response.text.then
 * resolve-promise, blocking=14518), no paints (rAF+3), answer dumped at the end;
 * the 110KB second answer produced NO longtask. The relay delivered all 134 chunks
 * promptly (maxDeliveryLag=16ms), so the body was streamable all along.
 * r127: read the folif body with the reader loop, segment complete top-level
 * elements with a quote-aware carry scanner, inject them as they arrive (decls
 * first, pending queue for early targets, leftovers to the host). Adl flavor and
 * readerless responses keep the r126 paths. Every failure still falls back fresh. */
const fs = require('fs');
const crypto = require('crypto');
const vm = require('vm');
const BASE = '/tmp/lb/r126.html';
const OUT = '/tmp/lb/r127.html';
const BASE_MD5 = 'c163ec1403852f19d83081eb7caa702b';
function md5(s) { return crypto.createHash('md5').update(s, 'utf8').digest('hex'); }
function cnt(s, t) { let n = 0, i = 0; while ((i = s.indexOf(t, i)) >= 0) { n++; i += t.length; } return n; }
let failed = 0;

const base = fs.readFileSync(BASE, 'utf8');
if (md5(base) !== BASE_MD5) { console.log('BUILDER FAIL: base md5 ' + md5(base)); process.exit(1); }
console.log('PASS base-md5-pin');

function needUnique(name, idx) { if (idx < 0 || base.indexOf(name) !== base.lastIndexOf(name)) { console.log('BUILDER FAIL: anchor ' + name); process.exit(1); } return idx; }
const A1 = needUnique('rv-r126', base.indexOf('rv-r126'));
const A2 = needUnique('zl-ship109', base.indexOf('zl-ship109'));
const s3a = needUnique('    /* r126:', base.indexOf('    /* r126:'));
const s3b = needUnique('    function fuAdlFrames', base.indexOf('    function fuAdlFrames'));
const na = needUnique("+ Q + 'r126 (", base.indexOf("+ Q + 'r126 ("));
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
const NEW_COMMENT = `    /* r127: the follow-up folif composer, r126 shape, plus the streaming raw route. The r126 field run proved the same-conversation follow-up works end to end but convicted the one-shot drain: the 460 kilobyte first answer blocked the frame 14.6 seconds inside the response text promise reaction, named by the long animation frame attribution, no paints until the whole answer dumped at once, while the 110 kilobyte second answer produced no longtask; the relay had delivered every chunk promptly so the body was streamable all along. The response body is now read with the reader loop and decoded per chunk; complete top-level elements are segmented with a quote-aware carry scanner and injected as they arrive: decls first, target fragment children host-first into the matching container with a pending queue for targets seen before their decl, targetless leftovers to the thread host, the rerender gate stays above four decls. Adl flavor bodies and readerless responses fall back to the r126 paths unchanged, and every failure falls back to the fresh post. Token sources and precedence unchanged from the r125 study. */`;
let S3 = NEW_COMMENT + SPAN.slice(cEnd + 2);
console.log('PASS s3-comment-swap');

/* edit 2: the res-then gets the reader branch */
const OLD_RESTHEN = `          fuLog('fu-sclif-res', 'st=' + r.status + ' ct=' + ct);
          return r.text();`;
const NEW_RESTHEN = `          fuLog('fu-sclif-res', 'st=' + r.status + ' ct=' + ct);
          var rd = null;
          try { rd = (r.body && typeof r.body.getReader === 'function') ? r.body.getReader() : null; } catch (eR) { rd = null; }
          if (rd && typeof TextDecoder !== 'undefined') return fuSclStream(text, ta, rd);
          return r.text();`;
if (cnt(S3, OLD_RESTHEN) !== 1) { console.log('BUILDER FAIL: res-then anchor n=' + cnt(S3, OLD_RESTHEN)); process.exit(1); }
S3 = S3.split(OLD_RESTHEN).join(NEW_RESTHEN);
console.log('PASS s3-resthen-reader');

/* edit 3: the then-body gets the null gate */
const OLD_TXHEAD = `        }).then(function (tx) {
          fuLog('fu-sclif-body'`;
const NEW_TXHEAD = `        }).then(function (tx) {
          if (tx === null) return;
          fuLog('fu-sclif-body'`;
if (cnt(S3, OLD_TXHEAD) !== 1) { console.log('BUILDER FAIL: then-head anchor n=' + cnt(S3, OLD_TXHEAD)); process.exit(1); }
S3 = S3.split(OLD_TXHEAD).join(NEW_TXHEAD);
console.log('PASS s3-null-gate');

/* edit 4: the streaming machinery before fuFresh */
const FUSTREAM = `    function fuTagEnd(buf, p) {
      var n = buf.length, q = p + 1;
      while (q < n) {
        var c = buf.charAt(q);
        if (c === '\\'' || c === '"') { var m = buf.indexOf(c, q + 1); if (m < 0) return -1; q = m + 1; continue; }
        if (c === '>') return q + 1;
        q++;
      }
      return -1;
    }
    function fuSegTop(buf) {
      var n = buf.length, p = 0, c;
      while (p < n && ((c = buf.charAt(p)) === ' ' || c === '\\n' || c === '\\r' || c === '\\t')) p++;
      if (p >= n) return -1;
      if (buf.charAt(p) !== '<') return -3;
      var q = fuTagEnd(buf, p);
      if (q < 0) return -1;
      var nm = '', r = p + 1;
      while (r < q - 1) { var ch2 = buf.charAt(r); if (ch2 === ' ' || ch2 === '>' || ch2 === '/') break; nm += (ch2 >= 'A' && ch2 <= 'Z') ? ch2.toLowerCase() : ch2; r++; }
      if (nm === 'style' || nm === 'script' || nm === 'textarea' || nm === 'title') {
        if (q >= 3 && buf.charAt(q - 2) === '/') return q;
        var cs = '</' + nm, k = q;
        for (;;) {
          var lt2 = buf.indexOf('<', k);
          if (lt2 < 0) return -1;
          var ok2 = true, i2 = 1;
          while (ok2 && i2 < cs.length) { var a2 = buf.charAt(lt2 + i2), b2 = cs.charAt(i2); if (a2 >= 'A' && a2 <= 'Z') a2 = a2.toLowerCase(); if (a2 !== b2) { ok2 = false; break; } i2++; }
          if (ok2) { var e4 = fuTagEnd(buf, lt2); if (e4 < 0) return -1; return e4; }
          k = lt2 + 1;
        }
      }
      if (q >= 3 && buf.charAt(q - 2) === '/') return q;
      var depth = 1, k3 = q;
      while (k3 < n) {
        var lt3 = buf.indexOf('<', k3);
        if (lt3 < 0) return -1;
        var nx = buf.charAt(lt3 + 1);
        if (nx === '/') {
          var e5 = fuTagEnd(buf, lt3);
          if (e5 < 0) return -1;
          depth--;
          if (depth === 0) return e5;
          k3 = e5; continue;
        }
        if (nx === '!') {
          if (buf.charAt(lt3 + 2) === '-' && buf.charAt(lt3 + 3) === '-') { var ce3 = buf.indexOf('-->', lt3); if (ce3 < 0) return -1; k3 = ce3 + 3; continue; }
          var e6 = fuTagEnd(buf, lt3); if (e6 < 0) return -1; k3 = e6; continue;
        }
        if (!(nx >= 'a' && nx <= 'z' || nx >= 'A' && nx <= 'Z')) { k3 = lt3 + 1; continue; }
        var e7 = fuTagEnd(buf, lt3);
        if (e7 < 0) return -1;
        if (!(e7 >= 3 && buf.charAt(e7 - 2) === '/')) depth++;
        k3 = e7;
      }
      return -1;
    }
    function fuSclStream(text, ta, rd) {
      return new Promise(function (resolve) {
        var dec = new TextDecoder('utf-8');
        var buf = '', flavor = 0, declN = 0, created = 0, puts = 0, hosts = 0, fragsN = 0, total = 0, chunks = 0, headStr = '', decls = [], pend = [], t0 = Date.now();
        function moveKids(fr, dest, isTgt) {
          var arr = Array.prototype.slice.call(fr.childNodes, 0);
          for (var z = 0; z < arr.length; z++) {
            try { dest.appendChild(arr[z]); puts++; if (isTgt) hosts++; } catch (e) {}
          }
        }
        function hostOf() {
          try { return document.querySelector('div.tonYlb') || document.querySelector('div[data-container-id]') || document.querySelector('section.bzXtMb'); } catch (e) { return null; }
        }
        function fuRawElem(seg) {
          try {
            var dd = new DOMParser().parseFromString('<div id="zlx">' + seg + '</div>', 'text/html');
            var root = dd.getElementById('zlx');
            if (!root) return 0;
            var host = hostOf();
            if (!host) return 2;
            var kids = Array.prototype.slice.call(root.childNodes, 0);
            for (var i = 0; i < kids.length; i++) {
              var nd = kids[i];
              if (!nd || nd.nodeType !== 1) continue;
              var cid = (nd.getAttribute && nd.getAttribute('data-container-id')) || '';
              if (!cid) continue;
              decls.push(String(cid)); declN++;
              var ex = null;
              try { ex = document.querySelector('div[data-container-id="' + cid + '"]'); } catch (e) {}
              if (ex) { try { root.removeChild(nd); } catch (e) {} }
              else { try { host.appendChild(nd); created++; } catch (e) {} }
            }
            if (declN > 4) return 1;
            var f2 = [];
            (function walk(n) { try { if (!n || n.nodeType !== 1) return; if (n.getAttribute && n.getAttribute('data-target-container-id')) f2.push(n); var c = n.childNodes; for (var w = 0; w < c.length; w++) walk(c[w]); } catch (e) {} })(root);
            for (var f = 0; f < f2.length; f++) {
              var fr = f2[f], tid = String(fr.getAttribute('data-target-container-id'));
              fragsN++;
              var tgt = null;
              try { tgt = document.querySelector('div[data-container-id="' + tid + '"]'); } catch (e) {}
              if (tgt) moveKids(fr, tgt, 1); else pend.push({ n: fr, t: tid });
            }
            var rest = Array.prototype.slice.call(root.childNodes, 0);
            for (var g = 0; g < rest.length; g++) {
              var lg = rest[g];
              if (!lg || lg.nodeType !== 1) continue;
              var hasT = false;
              (function walk2(n) { try { if (!n || n.nodeType !== 1 || hasT) return; if (n.getAttribute && n.getAttribute('data-target-container-id')) { hasT = true; return; } var c2 = n.childNodes; for (var w2 = 0; w2 < c2.length; w2++) walk2(c2[w2]); } catch (e) {} })(lg);
              if (!hasT) { try { host.appendChild(lg); puts++; } catch (e) {} }
            }
            return 0;
          } catch (e) { return 0; }
        }
        function stopFresh() {
          try { rd.cancel(); } catch (eC2) {}
          fuFresh(text);
          resolve(null);
        }
        function flush() {
          try { var tl = dec.decode(); if (tl) { buf += tl; total += tl.length; } } catch (eD) {}
          if (flavor !== 1) { resolve(buf); return; }
          if (buf) { try { fuRawElem(buf); } catch (eF2) {} buf = ''; }
          for (var p = 0; p < pend.length; p++) {
            var pe = pend[p], tgt2 = null;
            try { tgt2 = document.querySelector('div[data-container-id="' + pe.t + '"]'); } catch (e) {}
            if (tgt2) moveKids(pe.n, tgt2, 1); else { var h2 = hostOf(); if (h2) moveKids(pe.n, h2, 0); }
          }
          fuLog('fu-sclif-body', 'len=' + total + ' head=' + String(headStr || '').slice(0, 1200).replace(/\\s+/g, ' '));
          if (puts > 0) {
            fuSclState = 0;
            fuLog('fu-sclif-raw', 'len=' + total + ' decl=' + declN + ' created=' + created + ' frags=' + fragsN + ' put=' + puts + ' hosts=' + hosts + ' chunks=' + chunks + ' ms=' + (Date.now() - t0));
            fuLog('fu-sclif', 'ok raw put=' + puts + ' same-conversation continues');
            try { if (ta && ta.value) { ta.value = ''; if (typeof Event === 'function') ta.dispatchEvent(new Event('input')); } } catch (eC) {}
            try { window.scrollTo(0, 1000000000); var sc2 = document.querySelector('div[role=main]'); if (sc2 && sc2.scrollTo) sc2.scrollTo(0, 1000000000); } catch (eS) {}
            resolve(null); return;
          }
          fuLog('fu-sclif-raw', 'zero puts fallback fresh');
          stopFresh();
        }
        function step() {
          rd.read().then(function (m) {
            if (m && m.done) { flush(); return; }
            chunks++;
            var s = '';
            try { s = dec.decode(m.value, { stream: true }); } catch (eDec) { try { s = String(m.value); } catch (eS2) { s = ''; } }
            if (s) {
              buf += s; total += s.length;
              if (headStr.length < 1200) headStr = (headStr + s).slice(0, 1200);
            }
            if (!flavor) { var t = buf.replace(/^\\s+/, ''); if (t) { flavor = t.charAt(0) === '<' ? 1 : 2; if (flavor === 1) fuLog('fu-sclif-flavor', 'raw streaming'); } }
            if (flavor === 1) {
              for (;;) {
                var st = fuSegTop(buf);
                if (st === -1) break;
                if (st === -3) { var lt = buf.indexOf('<'); buf = lt < 0 ? '' : buf.slice(lt); continue; }
                var seg = buf.slice(0, st); buf = buf.slice(st);
                var act = fuRawElem(seg);
                if (act === 1) { fuLog('fu-sclif-raw', 'rerender shape decl=' + declN + ' ' + decls.slice(0, 4).join('|').slice(0, 80) + ' fallback fresh'); stopFresh(); return; }
                if (act === 2) { fuLog('fu-sclif-raw', 'no host fallback fresh'); stopFresh(); return; }
              }
              if (chunks <= 3 || chunks % 20 === 0) fuLog('fu-sclif-chunk', 'n=' + chunks + ' len=' + total + ' carry=' + buf.length + ' put=' + puts + ' ms=' + (Date.now() - t0));
            }
            step();
          }, function (e) {
            fuLog('fu-sclif-err', 'stream ' + String((e && e.message) || e).slice(0, 80) + ' fallback fresh');
            stopFresh();
          });
        }
        step();
      });
    }
    `;
const INJ_ANCHOR = '        function fuFresh(text) {';
if (cnt(S3, INJ_ANCHOR) !== 1) { console.log('BUILDER FAIL: fresh anchor n=' + cnt(S3, INJ_ANCHOR)); process.exit(1); }
S3 = S3.split(INJ_ANCHOR).join(FUSTREAM + INJ_ANCHOR);
console.log('PASS s3-fuSclStream-inserted');
const S3_NEW = S3;

/* ---------- note ---------- */
const NOTE = "+ Q + 'r127 (THE r126 FIELD VERDICT SHIPPED THE STREAMING RAW FOLIF ROUTE: the r126 run proved the same-conversation follow-up works, two follow-ups landed in the same thread with zero navigation and the composer cleared, but the operator slow and broken report is now explained: the 460 kilobyte first answer blocked the frame in one 14.6 second mega reaction named Response.text.then by the long animation frame attribution, three rAF ticks in fifteen seconds so no paints while the answer appeared only at the end, and the 110 kilobyte second answer produced no longtask at all; the relay had delivered all 134 chunks with 16 ms delivery lag before the block started, so the frame had the body streaming and never used it until the end; r127 keeps the adl route and the r126 raw fallback and adds the streaming raw route: the response body is read with the reader loop, decoded per chunk, complete top-level elements are segmented with a quote-aware carry scanner and injected as they arrive, decls first, target fragment children move host-first into the matching container with a pending queue for targets seen before their decl, targetless leftovers append to the thread host, the rerender gate stays above four decls, adl flavor bodies and readerless responses fall back to the r126 paths unchanged, success still clears the composer and keeps the conversation, every failure falls back to the fresh post, and the new witnesses fu-sclif-flavor, fu-sclif-chunk with per-chunk put and ms, and the chunks and ms fields in the final raw log will pin any surviving hot loop in the next export; the footer buttons are field-proven end to end this run, the Copied and Link copied toasts were captured in the export, the anim probe measured a healthy sixty ticks per second at boot so the slow-animation report closes as the freeze, and no captcha wall appeared; honest bounds: the inner engine of the 14.6 second block is not isolated, it sits in uninstrumented code inside the drain and put cascade, the streaming fix removes the mega task regardless and the chunk witnesses will name any survivor; next export read fu-sclif-flavor first, then fu-sclif-chunk, then fu-sclif-raw, then fu-sclif, then the longtask and loaf lines, then the fu lines as before)";

/* ---------- splices ---------- */
const applied = [];
applied.push([A1, A1 + 7, 'rv-r127']);
applied.push([A2, A2 + 10, 'zl-ship110']);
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
  ['tok-rv-r127', cnt(out, 'rv-r127') === 1, cnt(out, 'rv-r127')],
  ['tok-rv-r126-gone', cnt(out, 'rv-r126') === 0, cnt(out, 'rv-r126')],
  ['tok-ship110', cnt(out, 'zl-ship110') === 1, cnt(out, 'zl-ship110')],
  ['tok-ship109-gone', cnt(out, 'zl-ship109') === 0, cnt(out, 'zl-ship109')],
  ['tok-fuSclifTokens', cnt(out, 'function fuSclifTokens') === 1, cnt(out, 'function fuSclifTokens')],
  ['tok-fuSclif-def', cnt(out, 'function fuSclif(') === 1, cnt(out, 'function fuSclif(')],
  ['tok-fuSclRaw-def', cnt(out, 'function fuSclRaw(') === 1, cnt(out, 'function fuSclRaw(')],
  ['tok-fuSclStream-def', cnt(out, 'function fuSclStream(') === 1, cnt(out, 'function fuSclStream(')],
  ['tok-fuSegTop-def', cnt(out, 'function fuSegTop(') === 1, cnt(out, 'function fuSegTop(')],
  ['tok-fuTagEnd-def', cnt(out, 'function fuTagEnd(') === 1, cnt(out, 'function fuTagEnd(')],
  ['tok-fuSclwr-gone', cnt(out, 'function fuSclwr') === 0, cnt(out, 'function fuSclwr')],
  ['tok-null-gate', cnt(out, 'if (tx === null) return;') === 1, cnt(out, 'if (tx === null) return;')],
  ['tok-getreader', cnt(out, 'getReader') === cnt(base, 'getReader') + 2, cnt(out, 'getReader') + ' base=' + cnt(base, 'getReader')],
  ['tok-textdecoder', cnt(out, 'TextDecoder') === cnt(base, 'TextDecoder') + 2, cnt(out, 'TextDecoder') + ' base=' + cnt(base, 'TextDecoder')],
  ['tok-rtext-parity', cnt(out, 'r.text()') === cnt(base, 'r.text()'), cnt(out, 'r.text()') + ' base=' + cnt(base, 'r.text()')],
  ['tok-fuFresh13', cnt(out, 'fuFresh(text)') === 13, cnt(out, 'fuFresh(text)')],
  ['tok-raw-log8', cnt(out, "fuLog('fu-sclif-raw'") === 8, cnt(out, "fuLog('fu-sclif-raw'")],
  ['tok-rawlog2-parity', cnt(out, "fuLog('fu-sclif-body'") === cnt(base, "fuLog('fu-sclif-body'") + 1, cnt(out, "fuLog('fu-sclif-body'")],
  ['tok-errlog-parity', cnt(out, "fuLog('fu-sclif-err'") === cnt(base, "fuLog('fu-sclif-err'") + 1, cnt(out, "fuLog('fu-sclif-err'") + ' base=' + cnt(base, "fuLog('fu-sclif-err'")],
  ['tok-flavor-log', cnt(out, "fuLog('fu-sclif-flavor'") === 1, cnt(out, "fuLog('fu-sclif-flavor'")],
  ['tok-chunk-log', cnt(out, "fuLog('fu-sclif-chunk'") === 1, cnt(out, "fuLog('fu-sclif-chunk'")],
  ['tok-raw-gate2', cnt(out, "charAt(0) === '<'") === 2, cnt(out, "charAt(0) === '<'")],
  ['tok-rerender-stream', cnt(out, 'declN > 4') === 1, cnt(out, 'declN > 4')],
  ['tok-rerender-fallback', cnt(out, 'decl.length > 4') === 1, cnt(out, 'decl.length > 4')],
  ['tok-adlerr', cnt(out, "'adl-err '") === 1, cnt(out, "'adl-err '")],
  ['tok-headcap1200', cnt(out, 'slice(0, 1200)') === cnt(base, 'slice(0, 1200)') + 2, cnt(out, 'slice(0, 1200)') + ' base=' + cnt(base, 'slice(0, 1200)')],
  ['tok-headcap300-parity', cnt(out, 'slice(0, 300)') === cnt(base, 'slice(0, 300)'), cnt(out, 'slice(0, 300)')],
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

  /* R1: streamed raw turn body -> flavor witness, container created, content moved, ok raw, zero posts */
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

  if (failed) { console.log('BUILDER FAIL: ' + failed + ' gate(s) failed'); process.exit(1); }
  fs.writeFileSync(OUT, out);
  console.log('ALL GATES GREEN');
  console.log('WROTE ' + OUT + ' md5=' + md5(out) + ' bytes=' + Buffer.byteLength(out));
}
main().catch(function (e) { console.log('BUILDER FAIL: ' + (e && e.stack || e)); process.exit(1); });
