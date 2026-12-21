/*---
description: go-quickjs TestBoundFunctionInstanceOf
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function F() {}; var b = F.bind(); var o = new F();
		  checkEval([o instanceof b, b[Symbol.hasInstance](o)].join(","), "true,true");
});

testCase(1, function () {
function F() {}; var b = F.bind().bind(); var o = new F();
		  checkEval(String(o instanceof b), "true");
});

testCase(2, function () {
function F() {}; var b = F.bind(); checkEval(String({} instanceof b), "false");
});

testCase(3, function () {
function F() {}
		  Object.defineProperty(F, Symbol.hasInstance, {value: function () { return true }})
		  var b = F.bind(); checkEval(String(1 instanceof b), "true");
});

;__ce.end(undefined);
