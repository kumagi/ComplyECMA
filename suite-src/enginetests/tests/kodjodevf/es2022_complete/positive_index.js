/*---
description: js_interpreter es2022_complete::positive_index
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval("hello".at(0), "h");
});

testCase(1, function () {
checkEval([1, 2, 3].at(0), "1");
});

;__ce.end(undefined);
