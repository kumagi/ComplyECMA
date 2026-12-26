/*---
description: otto math::TestMath_exp
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Math.exp(NaN)
;
checkEval(Math.exp(+0), "1");
checkEval(Math.exp(-0), "1");
checkEval(Math.exp(Infinity), "Infinity");
checkEval(Math.exp(-Infinity), "0");

;__ce.end(undefined);
