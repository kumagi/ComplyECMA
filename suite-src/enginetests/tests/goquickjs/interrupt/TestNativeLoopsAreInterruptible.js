/*---
description: go-quickjs TestNativeLoopsAreInterruptible
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(evalText(""), "undefined");
});

testCase(2, function () {
checkEval(evalText("var a = new Array(1e6).fill(1)"), "undefined");
});

;__ce.end(undefined);
