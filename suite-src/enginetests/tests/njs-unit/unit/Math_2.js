/*---
description: njs unit::Math_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Math.acosh(0.9), "NaN");
});

testCase(1, function () {
checkEval(Math.acosh(1), "0");
});

testCase(2, function () {
checkEval(Math.acosh('Infinity'), "Infinity");
});

;__ce.end(undefined);
