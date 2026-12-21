/*---
description: go-quickjs TestGeneratorNewTarget
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function* g() { yield new.target } checkEval(String(g().next().value), "undefined");
});

testCase(1, function () {
function* g() { yield typeof new.target } checkEval(g().next().value, "undefined");
});

testCase(2, function () {
var g = function* () { yield new.target }
		  checkEval(String(g().next().value), "undefined");
});

testCase(3, function () {
function* g() { yield (() => new.target)() }
		  checkEval(String(g().next().value), "undefined");
});

;__ce.end(undefined);
