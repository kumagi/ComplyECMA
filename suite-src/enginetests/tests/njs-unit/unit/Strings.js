/*---
description: njs unit::Strings
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = '0123456789' + '012345';var b = 'abcdefghij' + 'klmnop';    checkEval(a = b, "abcdefghijklmnop");
});

testCase(1, function () {
String.prototype.my = function f() {return 7}; checkEval('a'.my(), "7");
});

testCase(2, function () {
checkEval('a'.my, "undefined");
});

testCase(3, function () {
var a = '123'
[2].toString();checkEval(a, "3");
});

testCase(4, function () {
checkEval(evalText("'喜ぶ'"), "喜ぶ");
});

;__ce.end(undefined);
