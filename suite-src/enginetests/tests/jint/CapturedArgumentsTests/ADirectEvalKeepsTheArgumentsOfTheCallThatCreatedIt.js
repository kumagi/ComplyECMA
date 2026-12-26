/*---
description: jint CapturedArgumentsTests::ADirectEvalKeepsTheArgumentsOfTheCallThatCreatedIt
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(1, function () {
function f() { return () => eval("arguments[0]"); } var h = f({ v: "first" }); f({ v: "second" }); checkEval(h().v, "first");
});

testCase(2, function () {
function f() { return eval("() => arguments[0]"); } var h = f({ v: "first" }); f({ v: "second" }); checkEval(h().v, "first");
});

testCase(3, function () {
function f() { eval("var g = () => arguments[0]"); return g; } var h = f({ v: "first" }); f({ v: "second" }); checkEval(h().v, "first");
});

testCase(4, function () {
function f() { "use strict"; return eval("() => arguments[0]"); } var h = f({ v: "first" }); f({ v: "second" }); checkEval(h().v, "first");
});

;__ce.end(undefined);
