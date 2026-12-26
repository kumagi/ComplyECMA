/*---
description: njs unit::Top_level_constructors_7
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "JSON.parse('{\"a\":{}g')");
});

testCase(1, function () {
checkThrows("SyntaxError", "JSON.parse('{\"a\":{},')");
});

testCase(2, function () {
checkThrows("SyntaxError", "JSON.parse('{\"a\":{},}')");
});

testCase(3, function () {
checkThrows("SyntaxError", "JSON.parse('{\"a\":{},,')");
});

testCase(4, function () {
checkThrows("SyntaxError", "JSON.parse('{\"a\":{},,}')");
});

testCase(5, function () {
checkThrows("SyntaxError", "JSON.parse('[')");
});

testCase(6, function () {
checkThrows("SyntaxError", "JSON.parse('[q')");
});

testCase(7, function () {
checkThrows("SyntaxError", "JSON.parse('[\"a')");
});

testCase(8, function () {
checkThrows("SyntaxError", "JSON.parse('[1 ')");
});

testCase(9, function () {
checkThrows("SyntaxError", "JSON.parse('[1,]')");
});

testCase(10, function () {
checkThrows("SyntaxError", "JSON.parse('[1 , 5 ')");
});

testCase(11, function () {
checkThrows("SyntaxError", "JSON.parse('{\"a\":'.repeat(32))");
});

testCase(12, function () {
checkThrows("SyntaxError", "JSON.parse('['.repeat(32))");
});

testCase(13, function () {
checkThrows("SyntaxError", "var o = JSON.parse('{', function(k, v) {return v;});o");
});

testCase(14, function () {
checkThrows("TypeError", function () {
var o = JSON.parse('{"a":1}',                    function(k, v) {return v.a.a;}); o
});
});

;__ce.end(undefined);
