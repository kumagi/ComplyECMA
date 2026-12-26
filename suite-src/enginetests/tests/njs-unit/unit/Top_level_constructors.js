/*---
description: njs unit::Top_level_constructors
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.parse('null'), "null");
});

testCase(1, function () {
checkEval(JSON.parse('true'), "true");
});

testCase(2, function () {
checkEval(JSON.parse('false'), "false");
});

testCase(3, function () {
checkEval(JSON.parse('0'), "0");
});

testCase(4, function () {
checkEval(JSON.parse('-1234.56e2'), "-123456");
});

testCase(5, function () {
checkEval(typeof(JSON.parse('true')), "boolean");
});

testCase(6, function () {
checkEval(typeof(JSON.parse('false')), "boolean");
});

testCase(7, function () {
checkEval(typeof(JSON.parse('1')), "number");
});

testCase(8, function () {
checkEval(typeof(JSON.parse('""')), "string");
});

testCase(9, function () {
checkEval(typeof(JSON.parse('{}')), "object");
});

testCase(10, function () {
checkEval(typeof(JSON.parse('[]')), "object");
});

testCase(11, function () {
checkEval(JSON.parse('"abc"'), "abc");
});

testCase(12, function () {
checkEval(JSON.parse('"\\""'), "\"");
});

testCase(13, function () {
checkEval(JSON.parse('"\\n"'), "\n");
});

testCase(14, function () {
checkEval(JSON.parse('"\\t"'), "\t");
});

;__ce.end(undefined);
