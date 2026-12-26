/*---
description: njs unit::ToInt32
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(-1.0 | 0, "-1");
});

testCase(1, function () {
checkEval(0.0 | 0, "0");
});

testCase(2, function () {
checkEval(0.001 | 0, "0");
});

testCase(3, function () {
checkEval(1.0 | 0, "1");
});

testCase(4, function () {
checkEval(2147483647.0 | 0, "2147483647");
});

testCase(5, function () {
checkEval(2147483648.0 | 0, "-2147483648");
});

testCase(6, function () {
checkEval(2147483649.0 | 0, "-2147483647");
});

testCase(7, function () {
checkEval(-1844674406941458432.0 | 0, "-2147483648");
});

testCase(8, function () {
checkEval(4.835703278458518e+24 /* 2**(53+29) + 2**30 */ | 0, "1073741824");
});

testCase(9, function () {
checkEval(9.671406556917036e+24 /* 2**(53+30) + 2**31 */ | 0, "-2147483648");
});

;__ce.end(undefined);
