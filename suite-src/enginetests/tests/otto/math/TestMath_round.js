/*---
description: otto math::TestMath_round
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Math.round(NaN)
;
checkEval(1/Math.round(0), "Infinity");
checkEval(1/Math.round(-0), "-Infinity");
checkEval(Math.round(Infinity), "Infinity");
checkEval(Math.round(-Infinity), "-Infinity");
checkEval(1/Math.round(0.1), "Infinity");
checkEval(1/Math.round(-0.1), "-Infinity");
checkEval(Math.round(3.5), "4");
checkEval(Math.round(-3.5), "-3");

;__ce.end(undefined);
