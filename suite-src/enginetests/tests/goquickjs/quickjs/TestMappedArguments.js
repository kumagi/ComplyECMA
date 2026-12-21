/*---
description: go-quickjs TestMappedArguments
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function (a) { arguments[0] = 9; return a })(1), "9");
});

testCase(1, function () {
checkEval((function (a) { a = 9; return arguments[0] })(1), "9");
});

testCase(2, function () {
checkEval((function (a, b) { b = 5; return arguments[1] })(1, 2), "5");
});

testCase(3, function () {
var args = (function (a) { a = 7; return arguments })(1); checkEval(String(args[0]), "7");
});

testCase(4, function () {
checkEval((function (a) { a = 9; return String(arguments[1]) })(1, 2), "2");
});

testCase(5, function () {
checkEval((function (a, b) { b = 9; return String(arguments[1]) })(1), "undefined");
});

testCase(6, function () {
checkEval((function (a, a) { a = 9; return [arguments[0], arguments[1]].join(",") })(1, 2), "1,9");
});

testCase(7, function () {
checkEval((function (a) { delete arguments[0]; a = 3; return String(arguments[0]) })(1), "undefined");
});

testCase(8, function () {
checkEval((function (a) { Object.defineProperty(arguments, "0", {writable: false});
		    a = 2; return [a, arguments[0]].join(",") })(1), "2,1");
});

testCase(9, function () {
checkEval((function (a) { Object.defineProperty(arguments, "0", {configurable: false});
		    a = 2; return [a, arguments[0]].join(",") })(1), "2,2");
});

testCase(10, function () {
checkEval((function (a) {
		    Object.defineProperty(arguments, "0",
		      {value: 20, writable: false, enumerable: false, configurable: false});
		    return a })(1), "20");
});

testCase(11, function () {
checkEval((function (a) { "use strict"; arguments[0] = 9; return a })(1), "1");
});

testCase(12, function () {
checkEval((function (a = 1) { arguments[0] = 9; return a })(1), "1");
});

testCase(13, function () {
checkEval((function (...a) { arguments[0] = 9; return a[0] })(1), "1");
});

testCase(14, function () {
checkEval((function ([a]) { arguments[0] = 9; return a })([1]), "1");
});

testCase(15, function () {
checkEval((function () { "use strict";
		    try { arguments.callee } catch (e) { return e.constructor.name } })(), "TypeError");
});

testCase(16, function () {
checkEval((function (a = 1) {
		    try { arguments.callee } catch (e) { return e.constructor.name } })(), "TypeError");
});

testCase(17, function () {
checkEval((function f() { return arguments.callee === f })(), "true");
});

testCase(19, function () {
function f(a, a) { return a } checkEval(String(f(1, 2)), "2");
});

testCase(20, function () {
checkThrows("SyntaxError", "\"use strict\"; throw 0; function f(a, a) {}");
});

testCase(21, function () {
checkThrows("SyntaxError", "throw 0; (a, a) => {}");
});

testCase(22, function () {
checkThrows("SyntaxError", "throw 0; function f(a, a = 1) {}");
});

testCase(24, function () {
checkThrows("SyntaxError", "throw 0; ({ m(a, a) {} })");
});

;__ce.end(undefined);
