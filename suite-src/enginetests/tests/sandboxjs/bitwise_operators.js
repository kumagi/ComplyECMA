/*---
description: SandboxJS bitwise_operators
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(1, function () {
checkEval((function () {
let test3 = 8; test3 >>>= 2; return test3
})(), "2");
});

testCase(2, function () {
checkEval((function () {
let test4 = -8; test4 >>>= 2; return test4
})(), "1073741822");
});

testCase(3, function () {
checkEval((function () {
let test5 = 16; test5 >>>= 1; return test5
})(), "8");
});

testCase(4, function () {
checkEval((function () {
let test6 = -1; test6 >>>= 0; return test6
})(), "4294967295");
});

testCase(10, function () {
checkEval(8 >> 1 >> 1, "2");
});

testCase(11, function () {
checkEval(1 << 2 << 1, "8");
});

testCase(12, function () {
checkEval(16 >>> 2 >> 1, "2");
});

testCase(13, function () {
checkEval(1 << 1 << 1, "4");
});

testCase(14, function () {
checkEval(16 >> 1 >> 1, "4");
});

;__ce.end(undefined);
