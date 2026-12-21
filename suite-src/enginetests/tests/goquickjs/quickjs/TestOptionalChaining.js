/*---
description: go-quickjs TestOptionalChaining
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
const o = {a: {b: 1}}; checkEval(o?.a?.b, "1");
});

testCase(1, function () {
const o = null; checkEval(String(o?.a), "undefined");
});

testCase(2, function () {
const o = {a: null}; checkEval(String(o.a?.b), "undefined");
});

testCase(3, function () {
const o = null; checkEval(String(o?.a.b.c), "undefined");
});

testCase(4, function () {
const o = {f: () => 5}; checkEval(o.f?.(), "5");
});

testCase(5, function () {
const o = {}; checkEval(String(o.f?.()), "undefined");
});

;__ce.end(undefined);
