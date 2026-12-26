/*---
description: jint ArrayTests::JoinWithPristinePrototypesIsUnchanged
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([0, 'a', , ,].join('-'), "0-a--");
});

testCase(1, function () {
checkEval([0, 'a', , ,].toString(), "0,a,,");
});

testCase(2, function () {
checkEval([1, 2, 3].join('-'), "1-2-3");
});

testCase(3, function () {
checkEval([].join('-'), "");
});

testCase(4, function () {
checkEval([7].join('-'), "7");
});

testCase(5, function () {
checkEval([null, undefined, 1].join('-'), "--1");
});

testCase(6, function () {
checkEval(new Array(3).join('-'), "--");
});

;__ce.end(undefined);
