/*---
description: njs unit::let_and_const_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "{{}a =}");
});

testCase(1, function () {
checkThrows("SyntaxError", "{{}a +=}");
});

testCase(2, function () {
checkThrows("SyntaxError", "{{}a -=}");
});

testCase(3, function () {
checkThrows("SyntaxError", "{{}a *=}");
});

testCase(4, function () {
checkThrows("SyntaxError", "{{}a /=}");
});

testCase(5, function () {
checkThrows("SyntaxError", "{{}a %=}");
});

testCase(6, function () {
checkThrows("SyntaxError", "{{}a ===}");
});

testCase(7, function () {
checkThrows("SyntaxError", "{{}a ==}");
});

testCase(8, function () {
checkThrows("SyntaxError", "{{}a !=}");
});

testCase(9, function () {
checkThrows("SyntaxError", "{{}a !==}");
});

testCase(10, function () {
checkThrows("SyntaxError", "{{}a >}");
});

testCase(11, function () {
checkThrows("SyntaxError", "{{}a <}");
});

testCase(12, function () {
checkThrows("SyntaxError", "{{}a <=}");
});

testCase(13, function () {
checkThrows("SyntaxError", "{{}a &&}");
});

testCase(14, function () {
checkThrows("SyntaxError", "{{}a ||}");
});

;__ce.end(undefined);
