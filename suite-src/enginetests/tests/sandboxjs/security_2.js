/*---
description: SandboxJS security_2
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(3, function () {
checkEval([].constructor.constructor.constructor.name, "Function");
});

testCase(4, function () {
checkEval((()=>{}).constructor.name, "Function");
});

testCase(5, function () {
checkEval((async ()=>{}).constructor.name, "AsyncFunction");
});

testCase(6, function () {
checkEval((function*(){}).constructor.name, "GeneratorFunction");
});

testCase(7, function () {
checkEval((async function*(){}).constructor.name, "AsyncGeneratorFunction");
});

testCase(9, function () {
checkEval([].anything = 1, "1");
});

testCase(10, function () {
checkEval([].filter = 1, "1");
});

testCase(11, function () {
checkEval([].constructor.prototype.flatMap = 1, "1");
});

testCase(12, function () {
checkEval([].__proto__.flatMap = 1, "1");
});

testCase(13, function () {
checkEval((function () {
let p; p = [].constructor.prototype; p.flatMap = 2; return [].flatMap;
})(), "2");
});

;__ce.end(undefined);
