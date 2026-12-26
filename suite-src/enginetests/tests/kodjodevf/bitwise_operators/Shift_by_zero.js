/*---
description: js_interpreter bitwise_operators::Shift_by_zero
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(42 << 0, "42");
});

testCase(1, function () {
checkEval(42 >> 0, "42");
});

;__ce.end(undefined);
