/*---
description: go-quickjs TestGeneratorParametersBindAtCall
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("var iter = {};\n\t\t  iter[Symbol.iterator] = function () { throw new TypeError(\"boom\"); };\n\t\t  function* g([x]) {}\n\t\t  try { g(iter); \"no error\" } catch (e) { e.message }"), "boom");
});

testCase(1, function () {
checkEval((0, eval)("var iter = {};\n\t\t  iter[Symbol.iterator] = function () { throw new TypeError(\"boom\"); };\n\t\t  async function* g([x]) {}\n\t\t  try { g(iter); \"no error\" } catch (e) { e.message }"), "boom");
});

testCase(2, function () {
var iter = {};
		  iter[Symbol.iterator] = function () { throw new TypeError("boom"); };
		  async function f([x]) {}
		  checkEval(typeof f(iter).then, "function");
});

testCase(3, function () {
var n = 0; function* g(a = n++) { yield a; } g(); g(); checkEval(String(n), "2");
});

testCase(4, function () {
function* g(a, b) { yield a; yield b; } checkEval([...g(1, 2)].join(","), "1,2");
});

testCase(5, function () {
function* g([a, b]) { yield a + b; } checkEval([...g([1, 2])].join(","), "3");
});

testCase(6, function () {
function* g({x} = {x: 5}) { yield x; } checkEval([...g()].join(","), "5");
});

testCase(7, function () {
function* g(...r) { yield r.length; } checkEval([...g(1, 2, 3)].join(","), "3");
});

;__ce.end(undefined);
