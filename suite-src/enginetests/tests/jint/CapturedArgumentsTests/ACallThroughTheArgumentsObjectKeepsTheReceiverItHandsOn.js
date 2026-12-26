/*---
description: jint CapturedArgumentsTests::ACallThroughTheArgumentsObjectKeepsTheReceiverItHandsOn
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function f() { return arguments[0](); } var a = f(function () { return this; }, "first"); f(function () { return 1; }, "second"); checkEval(a[1], "first");
});

testCase(1, function () {
function f() { return arguments[0](); } var a = f(function () { return this; }, { v: "first" }); f(function () { return 1; }, { v: "second" }); checkEval(a[1].v, "first");
});

testCase(2, function () {
function f() { return arguments[0]?.(); } var a = f(function () { return this; }, { v: "first" }); f(function () { return 1; }, { v: "second" }); checkEval(a[1].v, "first");
});

testCase(3, function () {
function tag() { return this; } function f() { return arguments[0]`x`; } var a = f(tag, { v: "first" }); f(tag, { v: "second" }); checkEval(a[1].v, "first");
});

testCase(4, function () {
function tag() { return this; } function f() { arguments.t = tag; return arguments.t`x`; } var a = f({ v: "first" }); f({ v: "second" }); checkEval(a[0].v, "first");
});

testCase(5, function () {
function f() { return arguments.valueOf(); } var a = f({ v: "first" }); f({ v: "second" }); checkEval(a[0].v, "first");
});

;__ce.end(undefined);
