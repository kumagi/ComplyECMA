/*---
description: go-quickjs TestNativeLoopsAreInterruptible
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)(""), "undefined");
});

testCase(2, function () {
checkEval((0, eval)("var a = new Array(1e6).fill(1)"), "undefined");
});

;__ce.end(undefined);
