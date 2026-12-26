/*---
description: njs unit::JSON_stringify
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.stringify(), "undefined");
});

testCase(1, function () {
checkEval(JSON.stringify(''), "\"\"");
});

testCase(2, function () {
checkEval(JSON.stringify('abc'), "\"abc\"");
});

testCase(3, function () {
checkEval(JSON.stringify(new String('abc')), "\"abc\"");
});

testCase(4, function () {
var s = new String('abc'); s.toString = () => 'xxx'; checkEval(JSON.stringify(s), "\"xxx\"");
});

testCase(5, function () {
checkEval(JSON.stringify(123), "123");
});

testCase(6, function () {
checkEval(JSON.stringify(-0), "0");
});

testCase(7, function () {
checkEval(JSON.stringify(0.00000123), "0.00000123");
});

testCase(8, function () {
checkEval(JSON.stringify(new Number(123)), "123");
});

testCase(9, function () {
var n = new Number(8.5); n.valueOf = () => 42;checkEval(JSON.stringify(n), "42");
});

testCase(10, function () {
checkEval(JSON.stringify(true), "true");
});

testCase(11, function () {
checkEval(JSON.stringify(false), "false");
});

testCase(12, function () {
checkEval(JSON.stringify(new Boolean(1)), "true");
});

testCase(13, function () {
checkEval(JSON.stringify(new Boolean(0)), "false");
});

testCase(14, function () {
checkEval(JSON.stringify(null), "null");
});

;__ce.end(undefined);
