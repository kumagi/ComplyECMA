/*---
description: ssrlive/javascript builtin_functions::test_array_fill
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
let arr = Array(); let arr2 = arr.push(1); let arr3 = arr.push(2); let arr4 = arr.push(3); let arr5 = arr.push(4); let filled = arr.fill(9, 1, 3); checkEval(filled.join(','), "1,9,9,4");
});

testCase(1, function () {
let arr = Array(); let arr2 = arr.push(1); let arr3 = arr.push(2); let arr4 = arr.push(3); let filled = arr.fill(0); checkEval(filled.join(','), "0,0,0");
});

;__ce.end(undefined);
