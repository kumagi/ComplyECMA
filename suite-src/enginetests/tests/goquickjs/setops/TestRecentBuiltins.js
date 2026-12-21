/*---
description: go-quickjs TestRecentBuiltins
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var order = []; Promise.try(() => order.push("sync"));
		  order.push("after"); checkEval(order.join(","), "sync,after");
});

testCase(1, function () {
var out = "";
		  Promise.try(() => { throw new TypeError("x"); }).catch(e => { out = e.name; });
		  checkEval(Promise.resolve().then(() => {}).then(() => out), "[object Promise]");
});

testCase(2, function () {
checkEval(String(Promise.try(() => 1) instanceof Promise), "true");
});

testCase(3, function () {
var s = Promise.resolve(); checkEval(String(Promise.try(() => s) === s), "true");
});

testCase(4, function () {
class P extends Promise {}
		  var s = P.resolve(); checkEval(String(P.try(() => s) === s), "true");
});

testCase(5, function () {
class P2 extends Promise {}
		  var s = Promise.resolve(); checkEval(String(P2.try(() => s) === s), "false");
});

testCase(6, function () {
checkEval((0, eval)("try { Promise.try.call(null, () => {}); \"no error\" }\n\t\t  catch (e) { e.constructor.name }"), "TypeError");
});

testCase(7, function () {
checkEval([Error.isError(new TypeError()), Error.isError({}),
		   Error.isError(Object.create(Error.prototype))].join(","), "true,false,false");
});

testCase(8, function () {
checkEval(RegExp.escape("hello.world"), "\\x68ello\\.world");
});

testCase(9, function () {
checkEval(RegExp.escape("^$\\.*+?()[]{}|/"), "\\^\\$\\\\\\.\\*\\+\\?\\(\\)\\[\\]\\{\\}\\|\\/");
});

testCase(10, function () {
checkEval(RegExp.escape("\t\n"), "\\t\\n");
});

testCase(11, function () {
checkEval([new RegExp(RegExp.escape("a.b")).test("a.b"),
		   new RegExp(RegExp.escape("a.b")).test("axb")].join(","), "true,false");
});

testCase(12, function () {
checkEval(String(Math.sumPrecise([1e20, 0.1, -1e20])), "0.1");
});

testCase(13, function () {
checkEval(String([1e20, 0.1, -1e20].reduce((a, b) => a + b, 0)), "0");
});

testCase(14, function () {
checkEval(String(Math.sumPrecise([1, 2, 3])), "6");
});

testCase(15, function () {
checkEval(String(Object.is(Math.sumPrecise([]), -0)), "true");
});

testCase(16, function () {
checkEval(String(Math.sumPrecise([Infinity, -Infinity])), "NaN");
});

testCase(17, function () {
checkEval(String(Math.sumPrecise([Infinity, 1])), "Infinity");
});

testCase(18, function () {
checkThrows("TypeError", function () {
RegExp.escape(1)
});
});

testCase(19, function () {
checkThrows("TypeError", function () {
RegExp.escape({})
});
});

testCase(20, function () {
checkThrows("TypeError", function () {
Math.sumPrecise(["a"])
});
});

testCase(21, function () {
checkThrows("TypeError", function () {
Math.sumPrecise(1)
});
});

;__ce.end(undefined);
