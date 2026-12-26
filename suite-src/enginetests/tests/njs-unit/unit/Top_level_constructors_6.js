/*---
description: njs unit::Top_level_constructors_6
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "JSON.parse('\"\\\\q\"')");
});

testCase(8, function () {
checkThrows("SyntaxError", "JSON.parse('{')");
});

testCase(9, function () {
checkThrows("SyntaxError", "JSON.parse('{{')");
});

testCase(10, function () {
checkThrows("SyntaxError", "JSON.parse('{[')");
});

testCase(11, function () {
checkThrows("SyntaxError", "JSON.parse('{\"a\"')");
});

testCase(12, function () {
checkThrows("SyntaxError", "JSON.parse('{\"a\":')");
});

testCase(13, function () {
checkThrows("SyntaxError", "JSON.parse('{\"a\":{')");
});

testCase(14, function () {
checkThrows("SyntaxError", "JSON.parse('{\"a\":{}')");
});

;__ce.end(undefined);
