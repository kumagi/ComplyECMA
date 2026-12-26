/*---
description: njs unit::let_and_const_4
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "{{}a ??}");
});

testCase(1, function () {
checkThrows("SyntaxError", "{{}a &}");
});

testCase(2, function () {
checkThrows("SyntaxError", "{{}a |}");
});

testCase(3, function () {
checkThrows("SyntaxError", "{{}a ^}");
});

testCase(4, function () {
checkThrows("SyntaxError", "{{}a <<}");
});

testCase(5, function () {
checkThrows("SyntaxError", "{{}a >>}");
});

testCase(6, function () {
checkThrows("SyntaxError", "{{}new}");
});

testCase(7, function () {
checkThrows("SyntaxError", "{{}delete}");
});

testCase(8, function () {
checkThrows("SyntaxError", "{{}void}");
});

testCase(9, function () {
checkThrows("SyntaxError", "{{}typeof}");
});

testCase(10, function () {
checkThrows("SyntaxError", "{{} ({a: 1, b: {}\n}\n})\n}");
});

testCase(11, function () {
checkThrows("SyntaxError", "object?.");
});

testCase(12, function () {
checkThrows("ReferenceError", function () {
`${{a: 1, b}}`
});
});

testCase(13, function () {
checkThrows("SyntaxError", "`${{a: 1, b:}}`");
});

testCase(14, function () {
checkThrows("SyntaxError", "`${{a: 1, b:,}}`");
});

;__ce.end(undefined);
