/*---
description: go-quickjs TestParametersBindInOrder
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function f({a}, b) { return a + "," + b } checkEval(f({a: 1}, 9), "1,9");
});

testCase(1, function () {
function f({a} = {x: 1}, b) { return a + "," + b } checkEval(f(undefined, 9), "undefined,9");
});

testCase(2, function () {
function f(x, {a}, b) { return [x, a, b].join(",") } checkEval(f(1, {a: 2}, 3), "1,2,3");
});

testCase(3, function () {
function f([a], [b], c) { return [a, b, c].join(",") } checkEval(f([1], [2], 3), "1,2,3");
});

testCase(4, function () {
var g = ({a}, b) => a + "," + b; checkEval(g({a: 1}, 2), "1,2");
});

testCase(5, function () {
function* g({a}, b) { yield a + "," + b } checkEval(g({a: 1}, 2).next().value, "1,2");
});

testCase(6, function () {
function f(a, b = a) { return a + "," + b } checkEval(f(1), "1,1");
});

testCase(7, function () {
function f(a = 1, b = a + 1) { return a + "," + b } checkEval(f(), "1,2");
});

testCase(8, function () {
function f(x = arguments[1], y) { return x + "," + y } checkEval(f(undefined, 2), "2,2");
});

testCase(9, function () {
class C { m(x = arguments[2], y = arguments[3], z) { return [x, y, z].join(",") } }
		  checkEval(C.prototype.m(undefined, undefined, "third", "fourth"), "third,fourth,third");
});

testCase(10, function () {
function f(a, ...r) { return a + "|" + r.join(",") } checkEval(f(1, 2, 3), "1|2,3");
});

testCase(11, function () {
function f(a, ...[b, c]) { return [a, b, c].join(",") } checkEval(f(1, 2, 3), "1,2,3");
});

testCase(12, function () {
function f(a = 1, b = 2) { return a + "," + b } checkEval(f(undefined, 5), "1,5");
});

testCase(13, function () {
function f(a) { return String(a) } checkEval(f(undefined), "undefined");
});

testCase(14, function () {
function f(a) { return String(a) } checkEval(f(), "undefined");
});

testCase(15, function () {
function f({a} = {a: 3}) { return String(a) } checkEval(f(undefined), "3");
});

testCase(16, function () {
checkThrows("ReferenceError", function () {
function f(x = y, y) { return x } f()
});
});

testCase(17, function () {
checkThrows("ReferenceError", function () {
function f(x = y, y) { return x } f(undefined, 1)
});
});

testCase(18, function () {
checkThrows("ReferenceError", function () {
function f(x = x) { return x } f()
});
});

testCase(19, function () {
checkThrows("ReferenceError", function () {
function f(a, b = c, c) { return b } f(1)
});
});

testCase(20, function () {
checkThrows("ReferenceError", function () {
var g = (x = y, y) => x; g()
});
});

testCase(21, function () {
checkThrows("ReferenceError", function () {
function* g(x = y, y) { yield x } g().next()
});
});

;__ce.end(undefined);
