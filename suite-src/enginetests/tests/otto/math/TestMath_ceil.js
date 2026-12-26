/*---
description: otto math::TestMath_ceil
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Math.ceil(NaN)
;
checkEval(Math.ceil(+0), "0");
checkEval(1/Math.ceil(-0), "-Infinity");
checkEval(Math.ceil(Infinity), "Infinity");
checkEval(Math.ceil(-Infinity), "-Infinity");
checkEval(1/Math.ceil(-0.5), "-Infinity");
checkEval(Math.ceil(-11), "-11");
checkEval(Math.ceil(-0.5), "0");
checkEval(Math.ceil(1.5), "2");

;__ce.end(undefined);
