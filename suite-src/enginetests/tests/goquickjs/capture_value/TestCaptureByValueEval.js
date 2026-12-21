/*---
description: go-quickjs TestCaptureByValueEval
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
'use strict'; function f(x) { const g = () => x; eval("x = 6"); return g() } checkEval(f(1), "6");
});

testCase(1, function () {
'use strict'; function f(x) { const g = () => x; (() => eval("x = 7"))(); return g() } checkEval(f(1), "7");
});

testCase(2, function () {
'use strict'; function f(x) { const g = () => x; (function () { eval("x = 8") })(); return g() } checkEval(f(1), "8");
});

;__ce.end(undefined);
