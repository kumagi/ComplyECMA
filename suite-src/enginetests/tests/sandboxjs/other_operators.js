/*---
description: SandboxJS other_operators
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(typeof '1', "string");
});

testCase(1, function () {
checkEval(typeof z === 'undefined', "true");
});

testCase(2, function () {
checkEval('a' in {a: 1}, "true");
});

testCase(3, function () {
checkEval((1,2), "2");
});

testCase(4, function () {
checkEval(void 2 == '2', "false");
});

testCase(5, function () {
checkEval(new Date(0).toISOString(), "1970-01-01T00:00:00.000Z");
});

testCase(6, function () {
checkEval(typeof 5 + "2", "number2");
});

testCase(7, function () {
checkEval(typeof (5 + 2), "number");
});

testCase(8, function () {
checkEval(typeof 5 === "number", "true");
});

testCase(9, function () {
checkEval(void 0 === undefined, "true");
});

testCase(10, function () {
checkEval(void 5 + 10, "NaN");
});

testCase(11, function () {
checkEval(typeof void 0, "undefined");
});

;__ce.end(undefined);
