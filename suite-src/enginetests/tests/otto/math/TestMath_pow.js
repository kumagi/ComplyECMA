/*---
description: otto math::TestMath_pow
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Math.pow(0, NaN)
;
checkEval(Math.pow(0, 0), "1");
checkEval(Math.pow(NaN, 0), "1");
checkEval(Math.pow(0, -0), "1");
checkEval(Math.pow(NaN, -0), "1");
checkEval(Math.pow(NaN, 1), "NaN");
checkEval(Math.pow(2, Infinity), "Infinity");
checkEval(1/Math.pow(2, -Infinity), "Infinity");
checkEval(Math.pow(1, Infinity), "NaN");
checkEval(Math.pow(1, -Infinity), "NaN");
checkEval(1/Math.pow(0.1, Infinity), "Infinity");
checkEval(Math.pow(0.1, -Infinity), "Infinity");
checkEval(Math.pow(Infinity, 1), "Infinity");
checkEval(1/Math.pow(Infinity, -1), "Infinity");
checkEval(Math.pow(-Infinity, 1), "-Infinity");
checkEval(Math.pow(-Infinity, 2), "Infinity");
checkEval(1/Math.pow(-Infinity, -1), "-Infinity");
checkEval(1/Math.pow(-Infinity, -2), "Infinity");
checkEval(1/Math.pow(0, 1), "Infinity");
checkEval(Math.pow(0, -1), "Infinity");
checkEval(1/Math.pow(-0, 1), "-Infinity");
checkEval(1/Math.pow(-0, 2), "Infinity");
checkEval(Math.pow(-0, -1), "-Infinity");
checkEval(Math.pow(-0, -2), "Infinity");
checkEval(Math.pow(-1, 0.1), "NaN");

            checkEval([ Math.pow(-1, +Infinity), Math.pow(1, Infinity) ], "NaN,NaN");
        

;__ce.end(undefined);
