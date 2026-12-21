/*---
description: go-quickjs TestFunctionToString
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function f(a, b) {} checkEval(f.toString(), "function f(a, b) {}");
});

testCase(1, function () {
checkEval((function () {}).toString(), "function () {}");
});

testCase(2, function () {
checkEval((() => 1).toString(), "() => 1");
});

testCase(3, function () {
checkEval((async () => 1).toString(), "async () => 1");
});

testCase(4, function () {
checkEval((function* () {}).toString(), "function* () {}");
});

testCase(5, function () {
class C { m() {} } checkEval(C.prototype.m.toString(), "m() {}");
});

testCase(6, function () {
class C { static m() {} } checkEval(C.m.toString(), "m() {}");
});

testCase(7, function () {
class C { async *m() {} } checkEval(C.prototype.m.toString(), "async *m() {}");
});

testCase(8, function () {
class C { get x() {} }
		  checkEval(Object.getOwnPropertyDescriptor(C.prototype, "x").get.toString(), "get x() {}");
});

testCase(9, function () {
class C { set x(v) {} }
		  checkEval(Object.getOwnPropertyDescriptor(C.prototype, "x").set.toString(), "set x(v) {}");
});

testCase(10, function () {
checkEval(({m() { return 1 }}).m.toString(), "m() { return 1 }");
});

testCase(11, function () {
checkEval(({*g() {}}).g.toString(), "*g() {}");
});

testCase(12, function () {
checkEval(({["a"]() {}}).a.toString(), "[\"a\"]() {}");
});

testCase(13, function () {
checkEval(Object.getOwnPropertyDescriptor({get x() {}}, "x").get.toString(), "get x() {}");
});

testCase(14, function () {
class C {} checkEval(C.toString(), "class C {}");
});

testCase(15, function () {
class C extends Array {} checkEval(C.toString(), "class C extends Array {}");
});

testCase(16, function () {
checkEval(Math.max.toString(), "function max() { [native code] }");
});

testCase(17, function () {
checkThrows("TypeError", function () {
Function.prototype.toString.call({})
});
});

testCase(18, function () {
checkThrows("TypeError", function () {
Function.prototype.toString.call(1)
});
});

testCase(19, function () {
checkThrows("TypeError", function () {
Function.prototype.toString.call(null)
});
});

;__ce.end(undefined);
