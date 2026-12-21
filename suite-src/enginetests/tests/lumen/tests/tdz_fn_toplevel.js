/*---
description: lumen tests::tdz_fn_toplevel
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let p=1; p
;
const q=2; checkEval(q+1, "3");
function f(){ let m=5; return m; } checkEval(f(), "5");
var g=10; checkEval(g, "10");
let a=1; { let a=2; } checkEval(a, "1");

;__ce.end(undefined);
