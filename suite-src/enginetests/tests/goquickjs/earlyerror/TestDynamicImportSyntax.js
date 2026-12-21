/*---
description: go-quickjs TestDynamicImportSyntax
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(6, function () {
checkEval(typeof (() => import("a")), "function");
});

testCase(7, function () {
checkEval(typeof (() => import("a", {with: {}})), "function");
});

testCase(8, function () {
checkEval(typeof (async () => await import("a")), "function");
});

;__ce.end(undefined);
