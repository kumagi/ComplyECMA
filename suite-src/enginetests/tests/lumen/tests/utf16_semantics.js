/*---
description: lumen tests::utf16_semantics
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const s = String.fromCharCode(0xD800, 0xDC00);
             s.length + ':' + encodeURI(s) + ':' + (s === '\u{10000}')
;
let bad = '';
             const chars = [0xDC00, 0xDDFF, 0xDFFF];
             for (let hi = 0xD800; hi <= 0xDBFF; hi++) {
               for (const lo of chars) {
                 const s = String.fromCharCode(hi, lo);
                 try { encodeURI(s); } catch (e) { bad += hi.toString(16) + '/' + lo.toString(16) + ' '; }
               }
             }
             checkEval(bad.slice(0, 40), "");
const lone = String.fromCharCode(0xD83D);
             checkEval(lone.length + ':' + lone.charCodeAt(0).toString(16) + ':' + (lone === '\uD83D')
             + ':' + JSON.stringify(lone) + ':' + ('\uD834' + '\uDF06' === '\uD834\uDF06')
             + ':' + '𝌆'.length + ':' + [...'𝌆'].length, "1:d83d:true:\"\\ud83d\":true:2:1");
'x'.codePointAt(-1) + ''
;
checkEval(('\uD834\uDF06').split('').length + '', "2");
checkEval(String.prototype.isWellFormed.call(String.fromCharCode(0xD800)) + '', "false");

;__ce.end(undefined);
