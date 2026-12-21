/*---
description: go-quickjs TestForeignValueRefusedConcurrently
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
(function (n) { let s = 0; for (let i = 0; i < n; i++) s += i; return s })
;
checkEval(({a: 41}), "[object Object]");
});

testCase(1, function () {
checkEval((function (x) { return typeof x }), "function (x) { return typeof x }");
});

;__ce.end(undefined);
