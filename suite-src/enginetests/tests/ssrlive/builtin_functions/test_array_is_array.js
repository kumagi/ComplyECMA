/*---
description: ssrlive/javascript builtin_functions::test_array_is_array
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
let arr = Array(); arr.push(1); checkEval(Array.isArray(arr), "true");
});

testCase(1, function () {
checkEval(Array.isArray(42), "false");
});

;__ce.end(undefined);
