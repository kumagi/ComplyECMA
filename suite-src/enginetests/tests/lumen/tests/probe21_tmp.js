/*---
description: lumen tests::probe21_tmp
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let x; { let x }
;
{let a}{let a}
;
let m=1; checkEval(m=2, "2");
checkEval((0, eval)("var n; var n"), "undefined");

;__ce.end(undefined);
