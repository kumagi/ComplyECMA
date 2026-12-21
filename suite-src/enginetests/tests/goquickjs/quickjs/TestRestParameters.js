/*---
description: go-quickjs TestRestParameters
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function f(...a) { return a.length; } checkEval(f(1,2,3), "3");
});

testCase(1, function () {
function f(a, ...rest) { return rest.join(","); } checkEval(f(1,2,3), "2,3");
});

testCase(2, function () {
function f(...a) { return a.length; } checkEval(f(), "0");
});

testCase(3, function () {
function f(...a) { return Array.isArray(a); } checkEval(f(1), "true");
});

testCase(4, function () {
function f(a, ...rest) {} checkEval(f.length, "1");
});

testCase(5, function () {
const f = (...a) => a.length; checkEval(f(1,2), "2");
});

;__ce.end(undefined);
