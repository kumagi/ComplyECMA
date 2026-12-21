/*---
description: lumen tests::inline_vars_reset_per_invocation
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function acc(n) {
               var t;
               if (n > 0) t = n;
               return typeof t;
             }
             var o = { acc: acc };
             function driver(o, n) { return o.acc(n); }
             for (var i = 0; i < 300; i++) driver(o, 1);
             checkEval(driver(o, 1) + ':' + driver(o, 0), "number:undefined");

;__ce.end(undefined);
