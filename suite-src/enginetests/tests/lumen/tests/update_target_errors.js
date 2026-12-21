/*---
description: lumen tests::update_target_errors
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a=5; a++; a
;
var o={x:1}; o.x++; checkEval(o.x, "2");
var a=[1]; a[0]++; checkEval(a[0], "2");

;__ce.end(undefined);
