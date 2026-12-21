/*---
description: lumen tests::inline_deopt_on_method_reassignment
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function A() {}
             A.prototype.m = function (x) { return x + 1; };
             var a = new A();
             function driver(a, i) { return a.m(i); }
             var s = 0;
             for (var i = 0; i < 500; i++) s += driver(a, i);
             A.prototype.m = function (x) { return x * 1000; };
             for (var i = 0; i < 10; i++) s += driver(a, i);
             checkEval(s, "170250");

;__ce.end(undefined);
