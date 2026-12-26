/*---
description: njs unit::global_this_10
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([].__proto__ === Array.prototype, "true");
});

testCase(1, function () {
checkEval([].__proto__.constructor === Array, "true");
});

testCase(2, function () {
checkEval([].constructor === Array, "true");
});

testCase(3, function () {
checkEval(([]).constructor(), "");
});

testCase(4, function () {
checkEval(Boolean(), "false");
});

testCase(5, function () {
checkEval(new Boolean(), "false");
});

testCase(6, function () {
checkEval(new Boolean, "false");
});

testCase(7, function () {
checkEval(Boolean(0), "false");
});

testCase(8, function () {
checkEval(Boolean(''), "false");
});

testCase(9, function () {
checkEval(Boolean(1), "true");
});

testCase(10, function () {
checkEval(Boolean('a'), "true");
});

testCase(11, function () {
checkEval(Boolean({}), "true");
});

testCase(12, function () {
checkEval(Boolean([]), "true");
});

testCase(13, function () {
checkEval(typeof Boolean(1), "boolean");
});

testCase(14, function () {
checkEval(typeof new Boolean(1), "object");
});

;__ce.end(undefined);
