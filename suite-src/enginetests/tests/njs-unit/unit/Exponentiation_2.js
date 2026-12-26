/*---
description: njs unit::Exponentiation_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((-0.9) ** Infinity, "0");
});

testCase(1, function () {
checkEval(0.9 ** -Infinity, "Infinity");
});

testCase(2, function () {
checkEval('Infinity' ** 0.1, "Infinity");
});

testCase(3, function () {
checkEval(Infinity ** '-0.1', "0");
});

testCase(4, function () {
checkEval((-Infinity) ** 3, "-Infinity");
});

testCase(5, function () {
checkEval('-Infinity' ** '3.1', "Infinity");
});

testCase(7, function () {
checkEval('-Infinity' ** -2, "0");
});

testCase(8, function () {
checkEval('0' ** 0.1, "0");
});

;__ce.end(undefined);
