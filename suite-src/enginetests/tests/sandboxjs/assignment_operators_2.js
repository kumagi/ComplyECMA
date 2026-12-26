/*---
description: SandboxJS assignment_operators_2
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function () {
let x = 5; x <<= 1; return x
})(), "10");
});

testCase(1, function () {
checkEval((function () {
let x = 8; x >>= 1; return x
})(), "4");
});

testCase(2, function () {
checkEval((function () {
let obj = {a: 1}; delete obj.a; return obj.a === undefined
})(), "true");
});

testCase(3, function () {
checkEval(delete {a: 1}.a, "true");
});

testCase(4, function () {
checkEval((function () {
let x = 10; x <<= 2; return x;
})(), "40");
});

testCase(5, function () {
checkEval((function () {
let x = 16; x >>= 2; return x;
})(), "4");
});

testCase(6, function () {
checkEval((1 == 1) == true, "true");
});

testCase(7, function () {
checkEval((function () {
let x = (1, 2, 3); return x
})(), "3");
});

testCase(8, function () {
checkEval((function () {
let x = 0; x = x || 5; return x
})(), "5");
});

testCase(9, function () {
checkEval((function () {
let x = 10; x = x && 5; return x
})(), "5");
});

testCase(10, function () {
checkEval((function () {
let x = 10; x &&= 5; return x
})(), "5");
});

testCase(11, function () {
checkEval((function () {
let x = 0; x &&= 5; return x
})(), "0");
});

testCase(12, function () {
checkEval((function () {
let x = false; x &&= true; return x
})(), "false");
});

testCase(13, function () {
checkEval((function () {
let x = 0; x ||= 5; return x
})(), "5");
});

testCase(14, function () {
checkEval((function () {
let x = 10; x ||= 5; return x
})(), "10");
});

;__ce.end(undefined);
