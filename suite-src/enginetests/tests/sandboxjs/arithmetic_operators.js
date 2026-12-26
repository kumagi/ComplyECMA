/*---
description: SandboxJS arithmetic_operators
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(1+1, "2");
});

testCase(1, function () {
checkEval(1 * 2 + 3 * (4 + 5) * 6, "164");
});

testCase(3, function () {
checkEval(1+2*4/5-6+7/8 % 9+10-11-12/13*14, "-16.448076923076925");
});

testCase(5, function () {
checkEval(2 ** 3, "8");
});

testCase(6, function () {
checkEval(10 ** 0, "1");
});

testCase(7, function () {
checkEval(2 ** 10, "1024");
});

testCase(8, function () {
checkEval(3 ** 2 ** 2, "81");
});

testCase(10, function () {
checkEval(+'1', "1");
});

testCase(11, function () {
checkEval(-'1', "-1");
});

testCase(12, function () {
checkEval(null?.a + 5, "NaN");
});

testCase(13, function () {
checkEval(({}).a ?? 10 + 5, "15");
});

testCase(14, function () {
checkEval((function () {
let x = 5; return x++ + 2
})(), "7");
});

;__ce.end(undefined);
