/*---
description: njs unit::test_44
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var r = new RegExp(); checkEval(r, "/(?:)/");
});

testCase(1, function () {
var r = new RegExp('.'); checkEval(r, "/./");
});

testCase(2, function () {
var r = new RegExp('.', 'igm'); checkEval(r, "/./gim");
});

testCase(3, function () {
var r = new RegExp('.', 'y'); checkEval(r, "/./y");
});

testCase(4, function () {
var r = new RegExp('abc'); checkEval(r.test('00abc11'), "true");
});

testCase(5, function () {
var r = new RegExp('abc', 'i'); checkEval(r.test('00ABC11'), "true");
});

testCase(6, function () {
checkEval(RegExp('α'.repeat(33)).toString()[32], "α");
});

testCase(7, function () {
checkThrows("SyntaxError", "new RegExp('', 'x')");
});

testCase(8, function () {
checkThrows("SyntaxError", "new RegExp('', 'g ')");
});

testCase(9, function () {
checkEval(new RegExp('', ''), "/(?:)/");
});

testCase(10, function () {
checkEval(new RegExp('', {toString:()=>'g'}), "/(?:)/g");
});

testCase(11, function () {
checkEval(RegExp({}), "/[object Object]/");
});

testCase(12, function () {
checkEval(RegExp(true), "/true/");
});

testCase(13, function () {
checkEval(RegExp(undefined), "/(?:)/");
});

testCase(14, function () {
checkEval(RegExp('abc', undefined), "/abc/");
});

;__ce.end(undefined);
