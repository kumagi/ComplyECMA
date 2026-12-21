/*---
description: go-quickjs TestFunctionToStringAfterAByteOrderMark
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
﻿function f(a) { return a } checkEval(f.toString(), "function f(a) { return a }");
});

testCase(2, function () {
checkEval(eval("\ufeff(() => 1)").toString(), "() => 1");
});

testCase(3, function () {
checkEval((0, eval)("\ufeff  (function g(a) { return a })").toString(), "function g(a) { return a }");
});

testCase(4, function () {
checkEval(new Function("\ufeffreturn () => 3")().toString(), "() => 3");
});

;__ce.end(undefined);
