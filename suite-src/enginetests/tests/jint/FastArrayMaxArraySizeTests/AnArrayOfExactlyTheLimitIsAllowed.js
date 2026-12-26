/*---
description: jint FastArrayMaxArraySizeTests::AnArrayOfExactlyTheLimitIsAllowed
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = { a: 1, b: 2, c: 3 };
var s = { [Symbol('a')]: 1, [Symbol('b')]: 2, [Symbol('c')]: 3 };
function* g() { yield 0; yield 1; yield 2; }
;
checkEval(Object.getOwnPropertyNames(o).length, "3");
});

testCase(1, function () {
var o = { a: 1, b: 2, c: 3 };
var s = { [Symbol('a')]: 1, [Symbol('b')]: 2, [Symbol('c')]: 3 };
function* g() { yield 0; yield 1; yield 2; }
;
checkEval(Object.getOwnPropertySymbols(s).length, "3");
});

;__ce.end(undefined);
