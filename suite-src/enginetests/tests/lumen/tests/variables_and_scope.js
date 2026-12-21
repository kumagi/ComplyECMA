/*---
description: lumen tests::variables_and_scope
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let x = 5; { let x = 9; } x
;
var a = 1; function f(){ a = 2; } f(); checkEval(a, "2");
const o = {a:1}; o.a += 4; checkEval(o.a, "5");

;__ce.end(undefined);
