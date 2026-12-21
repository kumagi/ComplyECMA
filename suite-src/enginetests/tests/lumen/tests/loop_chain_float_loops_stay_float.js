/*---
description: lumen tests::loop_chain_float_loops_stay_float
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(arr, n) {
               var s = 0.0, i = 0;
               while (--n >= 0) { s = s + arr[i] * 1.5; i++; }
               return s;
             }
             var a = [0.5, 1.25, 2.75, 3.125, 4.0625];
             for (var r = 0; r < 40; r++) f(a, 5);
             checkEval(f(a, 5), "17.53125");

;__ce.end(undefined);
