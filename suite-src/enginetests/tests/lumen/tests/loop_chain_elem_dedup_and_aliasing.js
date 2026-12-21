/*---
description: lumen tests::loop_chain_elem_dedup_and_aliasing
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(a, b, n) {
               var i = 0, s = 0;
               while (--n >= 0) { s = s + (a[i] & 0xff); b[i] = (a[i] & 0xf) + 1; s = s + (a[i] & 0xff); i++; }
               return s;
             }
             var x = [10, 20, 30, 40, 50, 60];
             for (var r = 0; r < 40; r++) { var y = [0,0,0,0,0,0]; f(x, y, 6); }
             checkEval(f(x, x, 6), "266");

;__ce.end(undefined);
