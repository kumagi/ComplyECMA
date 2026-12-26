/*---
description: njs unit::Comparisions
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(1 < 1, "false");
});

testCase(1, function () {
checkEval(1 <= 1, "true");
});

testCase(2, function () {
checkEval(1 <= 2, "true");
});

testCase(3, function () {
checkEval(2 > 1, "true");
});

testCase(4, function () {
checkEval(1 > 2, "false");
});

testCase(5, function () {
checkEval(1 > 1, "false");
});

testCase(6, function () {
checkEval(1 >= 1, "true");
});

testCase(7, function () {
checkEval(2 >= 1, "true");
});

testCase(8, function () {
checkEval(1 >= 2, "false");
});

;__ce.end(undefined);
