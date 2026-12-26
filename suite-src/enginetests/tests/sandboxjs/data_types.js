/*---
description: SandboxJS data_types
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(2, function () {
checkEval(evalText("\"test2\""), "test2");
});

testCase(4, function () {
checkEval(evalText("\"\\\\\""), "\\");
});

testCase(5, function () {
checkEval(`\\$$\${${`\\\`${'ok'}`}\\}`, "\\$$${\\`ok\\}");
});

testCase(6, function () {
checkEval(/a/.test('a'), "true");
});

testCase(7, function () {
checkEval(/a/i.test('A'), "true");
});

testCase(8, function () {
checkEval((function () {
let reg = /a/g; reg.exec('aaa'); return reg.exec('aaa').index
})(), "1");
});

testCase(9, function () {
checkEval((1n + 0x1n).toString(), "2");
});

testCase(10, function () {
checkEval(0b1010, "10");
});

testCase(11, function () {
checkEval(0B1111, "15");
});

testCase(12, function () {
checkEval(0b1010n.toString(), "10");
});

testCase(13, function () {
checkEval(0b1_000, "8");
});

testCase(14, function () {
checkEval(1_000, "1000");
});

;__ce.end(undefined);
