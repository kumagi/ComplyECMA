/*---
description: ssrlive/javascript builtin_functions::test_array_last_index_of
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
let arr = Array(); let arr2 = arr.push(1); let arr3 = arr.push(2); let arr4 = arr.push(3); let arr5 = arr.push(2); let arr6 = arr.push(1); checkEval(arr.lastIndexOf(2), "3");
});

testCase(1, function () {
let arr = Array(); let arr2 = arr.push(1); let arr3 = arr.push(2); let arr4 = arr.push(3); checkEval(arr.lastIndexOf(4), "-1");
});

testCase(2, function () {
let arr = Array(); let arr2 = arr.push(1); let arr3 = arr.push(2); let arr4 = arr.push(3); let arr5 = arr.push(2); checkEval(arr.lastIndexOf(2, 2), "1");
});

;__ce.end(undefined);
