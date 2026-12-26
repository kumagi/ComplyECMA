/*---
description: SandboxJS assignment_operators
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(3, function () {
checkEval(test2 = 1, "1");
});

testCase(8, function () {
checkEval((function () {
var z = 1; var z = 2; return z
})(), "2");
});

testCase(10, function () {
checkEval((function () {
var v = 1;  var v = Object; return v.name
})(), "Object");
});

testCase(11, function () {
checkEval((function () {
let a = 1; {let a = 2}; return a
})(), "1");
});

testCase(12, function () {
checkEval(delete 1, "true");
});

testCase(13, function () {
checkEval((function () {
let a = {b: 1}; return delete a.b
})(), "true");
});

testCase(14, function () {
checkEval((function () {
let b = {a: 1}; return delete b
})(), "false");
});

;__ce.end(undefined);
