/*---
description: njs unit::Weird_things
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('3' -+-+-+ '1' + '1' / '3' * '6' + '2', "42");
});

testCase(1, function () {
checkEval(((+!![])+(+!![])+(+!![])+(+!![])+[])+((+!![])+(+!![])+[]), "42");
});

testCase(2, function () {
checkEval(1+[[]+[]]-[]+[[]-[]]-1, "9");
});

testCase(3, function () {
checkEval([[]+[]]-[]+[[]-[]], "00");
});

testCase(4, function () {
checkEval(!--[][1], "true");
});

testCase(5, function () {
checkEval([].concat[1,2,3], "undefined");
});

testCase(6, function () {
checkEval('true' == true, "false");
});

testCase(7, function () {
checkEval(null == false, "false");
});

testCase(8, function () {
checkEval(0 == null, "false");
});

testCase(9, function () {
checkEval(!null, "true");
});

testCase(10, function () {
checkEval(0 === -0, "true");
});

testCase(11, function () {
checkEval(1/-0, "-Infinity");
});

testCase(12, function () {
checkEval(1/0 === 1/-0, "false");
});

testCase(13, function () {
checkEval(1 == true, "true");
});

testCase(14, function () {
checkEval(NaN === NaN, "false");
});

;__ce.end(undefined);
