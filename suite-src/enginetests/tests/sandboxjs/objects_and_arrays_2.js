/*---
description: SandboxJS objects_and_arrays_2
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([,,].length, "2");
});

testCase(1, function () {
checkEval([1,,].length, "2");
});

testCase(2, function () {
checkEval(1 in [1,,], "false");
});

testCase(3, function () {
checkEval([1,,2].length, "3");
});

testCase(4, function () {
checkEval(1 in [1,,2], "false");
});

testCase(5, function () {
checkEval([1,,2][2], "2");
});

;__ce.end(undefined);
