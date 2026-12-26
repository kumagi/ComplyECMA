/*---
description: js_interpreter es2022_complete::negative_index_second_to_last
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval("hello".at(-2), "l");
});

testCase(1, function () {
checkEval([10, 20, 30, 40].at(-2), "30");
});

;__ce.end(undefined);
