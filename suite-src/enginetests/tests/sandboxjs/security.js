/*---
description: SandboxJS security
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(2, function () {
checkEval(eval.name, "eval");
});

testCase(3, function () {
checkEval((function () {
return eval("1+1; 2+2;")
})(), "4");
});

testCase(4, function () {
checkEval(Function.name, "Function");
});

testCase(13, function () {
checkEval([+!+[]]+[], "1");
});

;__ce.end(undefined);
