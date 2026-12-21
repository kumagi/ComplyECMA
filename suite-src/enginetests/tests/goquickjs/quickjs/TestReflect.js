/*---
description: go-quickjs TestReflect
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Reflect.has({a:1}, "a"), "true");
});

testCase(1, function () {
checkEval(Reflect.get({a:5}, "a"), "5");
});

testCase(2, function () {
const o = {}; Reflect.set(o, "k", 1); checkEval(o.k, "1");
});

testCase(3, function () {
checkEval(Reflect.ownKeys({a:1,b:2}).join(","), "a,b");
});

testCase(4, function () {
checkEval(Reflect.getPrototypeOf([]) === Array.prototype, "true");
});

testCase(5, function () {
checkEval(Reflect.apply(Math.max, null, [1,5,2]), "5");
});

testCase(6, function () {
checkEval(Reflect.construct(Array, [1,2,3]).length, "3");
});

testCase(7, function () {
checkEval(Reflect.deleteProperty({a:1}, "a"), "true");
});

testCase(8, function () {
checkEval(Reflect.isExtensible({}), "true");
});

testCase(9, function () {
const o = {}; Reflect.defineProperty(o, "x", {value: 3}); checkEval(o.x, "3");
});

;__ce.end(undefined);
