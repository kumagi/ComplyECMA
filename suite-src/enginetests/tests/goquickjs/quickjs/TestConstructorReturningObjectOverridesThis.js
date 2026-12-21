/*---
description: go-quickjs TestConstructorReturningObjectOverridesThis
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function F() { this.a = 1; return {a: 2}; } checkEval(new F().a, "2");
});

testCase(1, function () {
function F() { this.a = 1; return 5; } checkEval(new F().a, "1");
});

;__ce.end(undefined);
