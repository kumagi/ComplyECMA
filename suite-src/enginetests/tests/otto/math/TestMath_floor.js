/*---
description: otto math::TestMath_floor
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Math.floor(NaN)
;
checkEval(Math.floor(+0), "0");
checkEval(1/Math.floor(-0), "-Infinity");
checkEval(Math.floor(Infinity), "Infinity");
checkEval(Math.floor(-Infinity), "-Infinity");
checkEval(Math.floor(-11), "-11");
checkEval(Math.floor(-0.5), "-1");
checkEval(Math.floor(1.5), "1");

;__ce.end(undefined);
