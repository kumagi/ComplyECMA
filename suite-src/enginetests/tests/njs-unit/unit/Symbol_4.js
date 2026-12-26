/*---
description: njs unit::Symbol_4
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(!Symbol(), "false");
});

testCase(1, function () {
checkEval(!!Symbol(), "true");
});

testCase(2, function () {
checkEval((Symbol('a') && Symbol('b')).toString(), "Symbol(b)");
});

testCase(3, function () {
checkEval((Symbol('a') || Symbol('b')).toString(), "Symbol(a)");
});

testCase(4, function () {
checkThrows("TypeError", function () {
+Symbol()
});
});

testCase(5, function () {
checkThrows("TypeError", function () {
-Symbol()
});
});

testCase(6, function () {
checkThrows("TypeError", function () {
~Symbol()
});
});

testCase(7, function () {
checkThrows("TypeError", function () {
var x = Symbol(); ++x
});
});

testCase(8, function () {
checkThrows("TypeError", function () {
var x = Symbol(); x++
});
});

testCase(9, function () {
checkThrows("TypeError", function () {
var x = Symbol(); --x
});
});

testCase(10, function () {
checkThrows("TypeError", function () {
var x = Symbol(); x--
});
});

testCase(12, function () {
checkThrows("TypeError", function () {
Symbol() > 'abc'
});
});

testCase(13, function () {
checkThrows("TypeError", function () {
'abc' > Symbol()
});
});

testCase(14, function () {
checkThrows("TypeError", function () {
'abc' + Symbol()
});
});

;__ce.end(undefined);
