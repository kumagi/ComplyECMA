/*---
description: go-quickjs TestRegExpModifierErrors
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "new RegExp(\"(?ii:a)\")");
});

testCase(1, function () {
checkThrows("SyntaxError", "new RegExp(\"(?i-i:a)\")");
});

testCase(2, function () {
checkThrows("SyntaxError", "new RegExp(\"(?-:a)\")");
});

testCase(3, function () {
checkThrows("SyntaxError", "new RegExp(\"(?x:a)\")");
});

testCase(4, function () {
checkThrows("SyntaxError", "new RegExp(\"(?u:a)\")");
});

testCase(5, function () {
checkThrows("SyntaxError", "new RegExp(\"(?i a)\")");
});

testCase(6, function () {
checkThrows("SyntaxError", "new RegExp(\"(?i)\")");
});

;__ce.end(undefined);
