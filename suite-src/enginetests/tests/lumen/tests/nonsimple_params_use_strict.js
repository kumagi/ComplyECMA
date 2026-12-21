/*---
description: lumen tests::nonsimple_params_use_strict
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(a){'use strict'; return a} f(5)
;
var o={m(){'use strict'; return 9}}; checkEval(o.m(), "9");
function f(a=3){return a} checkEval(f(), "3");

;__ce.end(undefined);
