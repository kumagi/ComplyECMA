/*---
description: jint BoundFunctionNameTests::APrefixedNameIsTheSameTextItAlwaysWas
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function f() {}).bind(null).name, "bound f");
});

testCase(1, function () {
checkEval((function f() {}).bind(null).bind(null).bind(null).name, "bound bound bound f");
});

testCase(2, function () {
checkEval((function () {}).bind(null).name, "bound ");
});

testCase(3, function () {
checkEval(Object.getOwnPropertyDescriptor({ get x() {} }, 'x').get.name, "get x");
});

testCase(4, function () {
checkEval(Object.getOwnPropertyDescriptor({ set x(v) {} }, 'x').set.name, "set x");
});

testCase(5, function () {
checkEval(Object.getOwnPropertyDescriptor({ get [Symbol.iterator]() {} }, Symbol.iterator).get.name, "get [Symbol.iterator]");
});

;__ce.end(undefined);
