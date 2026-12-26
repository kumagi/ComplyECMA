/*---
description: ssrlive/javascript builtin_functions::test_array_unshift
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
let arr = Array(); arr.push(3); arr.push(4); let len = arr.unshift(1, 2); checkEval(arr.join(',') + ',' + len, "1,2,3,4,4");
});

testCase(1, function () {
let arr = Array(); let len = arr.unshift(1, 2, 3); checkEval(len, "3");
});

;__ce.end(undefined);
