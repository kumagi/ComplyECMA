/*---
description: jint ArrayBuiltinMaxArraySizeTests::AnArrayOfExactlyTheLimitIsAllowed
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Array.prototype.toSorted.call({ length: 4, 0: 3, 1: 2, 2: 1, 3: 0 }).join(), "0,1,2,3");
});

testCase(1, function () {
checkEval(Array.prototype.toReversed.call({ length: 4, 0: 0, 1: 1, 2: 2, 3: 3 }).join(), "3,2,1,0");
});

testCase(2, function () {
checkEval(Array.prototype.with.call({ length: 4, 0: 0, 1: 1, 2: 2, 3: 3 }, 0, 'x').join(), "x,1,2,3");
});

testCase(3, function () {
checkEval(Array.prototype.toSpliced.call({ length: 4, 0: 0, 1: 1, 2: 2, 3: 3 }, 0, 0).join(), "0,1,2,3");
});

testCase(4, function () {
checkEval([1, 2, 3].toSpliced(0, 0, 4).join(), "4,1,2,3");
});

testCase(9, function () {
checkEval(Array.from({ length: 4, 0: 0, 1: 1, 2: 2, 3: 3 }).join(), "0,1,2,3");
});

;__ce.end(undefined);
