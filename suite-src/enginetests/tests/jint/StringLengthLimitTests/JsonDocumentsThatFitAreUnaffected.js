/*---
description: jint StringLengthLimitTests::JsonDocumentsThatFitAreUnaffected
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.stringify(new Array(3)), "[null,null,null]");
});

testCase(1, function () {
checkEval(JSON.stringify([1, undefined, function () {}, Symbol()]), "[1,null,null,null]");
});

testCase(2, function () {
checkEval(JSON.stringify([1, 2], null, 4).replace(/\n/g, '|'), "[|    1,|    2|]");
});

testCase(3, function () {
checkEval(JSON.stringify({ a: undefined, b: 1 }), "{\"b\":1}");
});

testCase(4, function () {
checkEval(JSON.stringify(['x'.repeat(1 << 20)]).length, "1048580");
});

;__ce.end(undefined);
