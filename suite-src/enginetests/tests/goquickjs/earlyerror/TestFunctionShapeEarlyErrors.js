/*---
description: go-quickjs TestFunctionShapeEarlyErrors
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "throw 0; function f(...a) { \"use strict\"; }");
});

testCase(1, function () {
checkThrows("SyntaxError", "throw 0; function f([a]) { \"use strict\"; }");
});

testCase(2, function () {
checkThrows("SyntaxError", "throw 0; function f({a}) { \"use strict\"; }");
});

testCase(3, function () {
checkThrows("SyntaxError", "throw 0; function f(a = 1) { \"use strict\"; }");
});

testCase(4, function () {
checkThrows("SyntaxError", "throw 0; 0, function (a, ...r) { \"use strict\"; };");
});

testCase(5, function () {
checkThrows("SyntaxError", "throw 0; var f = (...a) => { \"use strict\"; };");
});

testCase(6, function () {
checkThrows("SyntaxError", "throw 0; ({ m(...a) { \"use strict\"; } });");
});

testCase(7, function () {
checkThrows("SyntaxError", "throw 0; class C { m(...a) { \"use strict\"; } }");
});

testCase(8, function () {
checkThrows("SyntaxError", "throw 0; class C { static m(...a) { \"use strict\"; } }");
});

testCase(9, function () {
checkThrows("SyntaxError", "throw 0; function* g(...a) { \"use strict\"; }");
});

testCase(11, function () {
checkThrows("SyntaxError", "\"use strict\"; throw 0; function f(a, ...r) { \"use strict\"; }");
});

testCase(12, function () {
checkThrows("SyntaxError", "throw 0; var {...a,} = {};");
});

testCase(13, function () {
checkThrows("SyntaxError", "throw 0; var [...a,] = [];");
});

testCase(14, function () {
checkThrows("SyntaxError", "throw 0; ({...a,} = {});");
});

testCase(15, function () {
checkThrows("SyntaxError", "throw 0; [...a,] = [];");
});

testCase(16, function () {
checkThrows("SyntaxError", "throw 0; var [...a, b] = [];");
});

testCase(17, function () {
checkThrows("SyntaxError", "throw 0; while (false) function f() {}");
});

testCase(18, function () {
checkThrows("SyntaxError", "throw 0; do function f() {} while (false)");
});

testCase(19, function () {
checkThrows("SyntaxError", "throw 0; for (;false;) function f() {}");
});

testCase(20, function () {
checkThrows("SyntaxError", "throw 0; while (false) l: function f() {}");
});

testCase(21, function () {
checkThrows("SyntaxError", "throw 0; do label1: label2: function f() {} while (false)");
});

testCase(22, function () {
checkThrows("SyntaxError", "throw 0; if (false) l: function f() {}");
});

testCase(23, function () {
checkThrows("SyntaxError", "throw 0; for (;false;) l: function f() {}");
});

testCase(24, function () {
checkThrows("SyntaxError", "\"use strict\"; throw 0; if (false) function f() {}");
});

testCase(25, function () {
function f(a) { "use strict"; return 1 } checkEval(String(f(0)), "1");
});

testCase(26, function () {
"use strict"; function f(...a) { return a.length } checkEval(String(f(1)), "1");
});

testCase(27, function () {
class C { m(a) { "use strict"; return 2 } } checkEval(String(new C().m()), "2");
});

testCase(28, function () {
var {a, ...r} = {a: 1, b: 2}; checkEval(a + "," + JSON.stringify(r), "1,{\"b\":2}");
});

testCase(29, function () {
var [...a] = [1, 2]; checkEval(a.join(","), "1,2");
});

testCase(30, function () {
var [a,] = [1]; checkEval(String(a), "1");
});

testCase(31, function () {
var {a,} = {a: 1}; checkEval(String(a), "1");
});

testCase(32, function () {
checkEval(String([1, 2,].length), "2");
});

testCase(33, function () {
if (false) function f() {} checkEval("ok", "ok");
});

testCase(34, function () {
l: function f() {} checkEval("ok", "ok");
});

testCase(35, function () {
{ l: function f() {} } checkEval("ok", "ok");
});

testCase(36, function () {
l: { break l } checkEval("ok", "ok");
});

;__ce.end(undefined);
