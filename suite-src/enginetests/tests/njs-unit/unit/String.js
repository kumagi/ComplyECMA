/*---
description: njs unit::String
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String(), "");
});

testCase(1, function () {
checkEval(new String(), "");
});

testCase(2, function () {
checkEval(new String, "");
});

testCase(3, function () {
checkEval(String(123), "123");
});

testCase(4, function () {
checkEval(new String(123), "123");
});

testCase(5, function () {
checkEval(String(Symbol()), "Symbol()");
});

testCase(6, function () {
checkEval(String(Symbol('desc')), "Symbol(desc)");
});

testCase(7, function () {
checkThrows("TypeError", function () {
new String(Symbol())
});
});

testCase(8, function () {
checkThrows("TypeError", function () {
String(Object(Symbol()))
});
});

testCase(9, function () {
checkEval(Object('123').length, "3");
});

testCase(10, function () {
checkEval(new String(123).length, "3");
});

testCase(11, function () {
checkEval(new String(123).toString(), "123");
});

testCase(12, function () {
checkEval(String([1,2,3]), "1,2,3");
});

testCase(13, function () {
checkEval(new String([1,2,3]), "1,2,3");
});

testCase(14, function () {
var s = new String('αβ'); s.one = 1; checkEval('one' in s, "true");
});

;__ce.end(undefined);
