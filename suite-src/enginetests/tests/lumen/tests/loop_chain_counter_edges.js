/*---
description: lumen tests::loop_chain_counter_edges
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(i, n) {
               var s = 0;
               while (--n >= 0) { s = (s + i) % 97; i = i + 1; }
               return s + ':' + i;
             }
             for (var r = 0; r < 40; r++) f(5, 10);
             f(2147483640, 20)
;
function f(i, n) {
               var last = 0;
               while (--n >= 0) { i = i + 1; last = i; }
               return last;
             }
             for (var r = 0; r < 40; r++) f(3, 10);
             checkEval(f(9007199254740989, 6), "9007199254740992");

;__ce.end(undefined);
