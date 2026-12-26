/*---
description: njs unit::Optional_chaining_ternary_disambiguation_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(NaN & 65536, "0");
});

testCase(1, function () {
checkEval(12 ^ 6, "10");
});

testCase(2, function () {
checkEval(-1 ^ 65536, "-65537");
});

testCase(3, function () {
checkEval(-2147483648 ^ 65536, "-2147418112");
});

testCase(4, function () {
checkEval(9223372036854775808 ^ 65536, "65536");
});

testCase(5, function () {
checkEval(NaN ^ 65536, "65536");
});

testCase(6, function () {
var x = '1'; checkEval(+x + 2, "3");
});

;__ce.end(undefined);
