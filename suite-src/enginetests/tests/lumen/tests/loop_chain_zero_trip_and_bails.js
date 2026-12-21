/*---
description: lumen tests::loop_chain_zero_trip_and_bails
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(n) {
               var s = 'keep';
               var arr = [1, 2, 3];
               var i = 0, t = 0;
               while (--n >= 0) { t = arr[i] & 3; i++; s = 1; }
               return s + ':' + t + ':' + i;
             }
             f(5); f(0) + '|' + f(-3) + '|' + f(2)
;
function f(arr, n) {
               var s = 0, i = 0;
               while (--n >= 0) { s = s + (arr[i] & 0xff); i++; }
               return s;
             }
             var good = [1, 2, 3, 4, 5, 6, 7, 8];
             for (var r = 0; r < 40; r++) f(good, 8);
             var holey = [1, 2, , 4, 5];
             checkEval(f(holey, 5) + ':' + f(good, 8) + ':' + f([1.5, 2, 3.25, 4], 4), "12:36:10");

;__ce.end(undefined);
