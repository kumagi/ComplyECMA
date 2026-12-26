/*---
description: ssrlive/javascript builtin_functions::test_json_parse_array
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
let arr = JSON.parse('[1, "hello", true, null]'); checkEval(arr[1], "hello");
});

testCase(1, function () {
let arr = JSON.parse('[1, "hello", true, null]'); checkEval(arr[2], "true");
});

;__ce.end(undefined);
