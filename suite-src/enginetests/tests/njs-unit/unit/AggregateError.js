/*---
description: njs unit::AggregateError
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
AggregateError()
});
});

testCase(2, function () {
let e = AggregateError([1, 2, 3], 'm'); checkEval(e.message, "m");
});

testCase(3, function () {
let e = AggregateError([1, 2, 3], 'm'); checkEval(e.errors, "1,2,3");
});

testCase(4, function () {
let e = AggregateError('abc'); checkEval(e.errors, "a,b,c");
});

testCase(5, function () {
let e = AggregateError('1234567'); checkEval(e.errors, "1,2,3,4,5,6,7");
});

testCase(7, function () {
var v = Object.defineProperty([], 1025, {get: () => 1});checkEval(AggregateError(v).errors[23], "undefined");
});

testCase(8, function () {
var v = Object.defineProperty([], 2**20, {get: () => 1});checkEval(AggregateError(v).errors[2**19], "undefined");
});

;__ce.end(undefined);
