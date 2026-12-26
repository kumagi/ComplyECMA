/*---
description: njs unit::test_48
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(2, function () {
checkEval(Math.atan2(-0, -0) + Math.PI, "0");
});

testCase(3, function () {
checkEval(Math.atan2('-0', '-1') + Math.PI, "0");
});

testCase(4, function () {
checkEval(Math.atan2(-0.1, 0) + Math.PI/2, "0");
});

testCase(5, function () {
checkEval(Math.atan2(-1, -0) + Math.PI/2, "0");
});

testCase(6, function () {
checkEval(Math.atan2(1, 'Infinity'), "0");
});

testCase(7, function () {
checkEval(Math.atan2(0.1, -Infinity) - Math.PI, "0");
});

testCase(9, function () {
checkEval(Math.atan2('-0.1', -Infinity) + Math.PI, "0");
});

testCase(10, function () {
checkEval(Math.atan2(Infinity, -5) - Math.PI/2, "0");
});

testCase(11, function () {
checkEval(Math.atan2(-Infinity, 5) + Math.PI/2, "0");
});

testCase(12, function () {
checkEval(Math.atan2('Infinity', 'Infinity') - Math.PI/4, "0");
});

testCase(13, function () {
checkEval(Math.atan2(Infinity, -Infinity) - 3*Math.PI/4, "0");
});

testCase(14, function () {
checkEval(Math.atan2(-Infinity, 'Infinity') + Math.PI/4, "0");
});

;__ce.end(undefined);
