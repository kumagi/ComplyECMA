/*---
description: go-quickjs TestLogicalOperators
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(true && false, "false");
});

testCase(1, function () {
checkEval(1 && 2, "2");
});

testCase(2, function () {
checkEval(0 || 'x', "x");
});

testCase(3, function () {
checkEval(null ?? 'default', "default");
});

testCase(4, function () {
checkEval(0 ?? 'default', "0");
});

testCase(5, function () {
checkEval(!0, "true");
});

testCase(6, function () {
checkEval(!!'x', "true");
});

;__ce.end(undefined);
