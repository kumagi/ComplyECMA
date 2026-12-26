/*---
description: njs unit::Top_level_constructors_5
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "JSON.parse()");
});

testCase(1, function () {
checkThrows("SyntaxError", "JSON.parse([])");
});

testCase(2, function () {
checkThrows("SyntaxError", "JSON.parse('')");
});

testCase(3, function () {
checkThrows("SyntaxError", "JSON.parse('fals')");
});

testCase(4, function () {
checkThrows("SyntaxError", "JSON.parse(' t')");
});

testCase(5, function () {
checkThrows("SyntaxError", "JSON.parse('nu')");
});

testCase(6, function () {
checkThrows("SyntaxError", "JSON.parse('-')");
});

testCase(7, function () {
checkThrows("SyntaxError", "JSON.parse('--')");
});

testCase(8, function () {
checkThrows("SyntaxError", "JSON.parse('1-')");
});

testCase(9, function () {
checkThrows("SyntaxError", "JSON.parse('1ee1')");
});

testCase(10, function () {
checkThrows("SyntaxError", "JSON.parse('1eg')");
});

testCase(11, function () {
checkThrows("SyntaxError", "JSON.parse('0x01')");
});

testCase(12, function () {
checkThrows("SyntaxError", "JSON.parse('\"абв')");
});

testCase(13, function () {
checkThrows("SyntaxError", "JSON.parse('\"\b')");
});

testCase(14, function () {
checkThrows("SyntaxError", "JSON.parse('\"\\\\u')");
});

;__ce.end(undefined);
