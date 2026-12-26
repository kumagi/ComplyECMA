/*---
description: jint ArrayTests::IncludesClampsAnOutOfRangeFromIndexInsteadOfNarrowingIt
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([1,2,3].includes(1, 1e20), "false");
});

testCase(1, function () {
checkEval([1,2,3].includes(1, 9e18), "false");
});

testCase(2, function () {
checkEval([1,2,3].includes(1, 2147483648), "false");
});

testCase(3, function () {
checkEval([1,2,3].includes(undefined, 1e20), "false");
});

testCase(4, function () {
checkEval([1,2,3].includes(1, -1e20), "true");
});

testCase(5, function () {
checkEval([1,2,3].includes(1, Infinity), "false");
});

testCase(6, function () {
checkEval([1,2,3].includes(1, -Infinity), "true");
});

testCase(7, function () {
checkEval([1,2,3].includes(3, 2), "true");
});

testCase(8, function () {
checkEval([1,2,3].includes(1, 3), "false");
});

testCase(9, function () {
checkEval([1,2,3].includes(1, -3), "true");
});

;__ce.end(undefined);
