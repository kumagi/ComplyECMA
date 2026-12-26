/*---
description: njs unit::let_and_const_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "{{}{++}");
});

testCase(3, function () {
checkThrows("SyntaxError", "{{}{1/}");
});

testCase(4, function () {
checkThrows("SyntaxError", "{{}{1>>}");
});

testCase(5, function () {
checkThrows("SyntaxError", "{{}{r=}");
});

testCase(6, function () {
checkThrows("SyntaxError", "{{}{var a = }");
});

testCase(7, function () {
checkThrows("SyntaxError", "{{}T=>}");
});

testCase(8, function () {
checkThrows("SyntaxError", "{{}a = b +}");
});

testCase(9, function () {
checkThrows("SyntaxError", "{{}a = b -}");
});

testCase(10, function () {
checkThrows("SyntaxError", "{{}a = b *}");
});

testCase(11, function () {
checkThrows("SyntaxError", "{{}a = b /}");
});

testCase(12, function () {
checkThrows("SyntaxError", "{{}a = b %}");
});

testCase(13, function () {
checkThrows("ReferenceError", function () {
{{}a = b++}
});
});

testCase(14, function () {
checkThrows("ReferenceError", function () {
{{}a = b--}
});
});

;__ce.end(undefined);
