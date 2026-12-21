/*---
description: lumen tests::inline_argc_adjustment_and_returns
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(a, b, c) { return '' + a + b + c; }
             var o = { f: f };
             function d2(o) { return o.f(1, 2); }
             function d5(o) { return o.f(1, 2, 3, 4, 5); }
             for (var i = 0; i < 300; i++) { d2(o); d5(o); }
             d2(o) + '|' + d5(o)
;
function find(arr, x) {
               for (var i = 0; i < arr.length; i++) {
                 if (arr[i] === x) return i;
               }
               return -1;
             }
             var o = { find: find };
             var arr = [3, 1, 4, 1, 5, 9, 2, 6];
             function driver(o, x) { return o.find(arr, x); }
             var s = 0;
             for (var i = 0; i < 400; i++) s += driver(o, i & 7);
             checkEval(s + ':' + driver(o, 9) + ':' + driver(o, 42), "900:5:-1");

;__ce.end(undefined);
