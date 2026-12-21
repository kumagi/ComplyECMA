/*---
description: go-quickjs TestErrorCauseIsAskedFor
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var e = new Error("x", {cause: 1}); checkEval(String(e.cause), "1");
});

testCase(1, function () {
var e = new Error("x", {}); checkEval(String("cause" in e), "false");
});

testCase(2, function () {
var e = new Error("x"); checkEval(String("cause" in e), "false");
});

testCase(3, function () {
var e = new Error("x", {cause: undefined}); checkEval(["cause" in e, String(e.cause)].join(","), "true,undefined");
});

testCase(4, function () {
checkEval((0, eval)("try { new Error(\"x\", {get cause() { throw new RangeError() }}) }\n\t\t  catch (e) { e.constructor.name }"), "RangeError");
});

testCase(5, function () {
checkEval((0, eval)("try { new Error(\"x\", new Proxy({}, {has: function () { throw new RangeError() }})) }\n\t\t  catch (e) { e.constructor.name }"), "RangeError");
});

testCase(6, function () {
var e = new TypeError("x", {cause: "c"}); checkEval([e.name, e.message, e.cause].join(","), "TypeError,x,c");
});

;__ce.end(undefined);
