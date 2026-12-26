/*---
description: njs unit::let_and_const_5
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(`${{a: 1, b: 2,}}`, "[object Object]");
});

testCase(1, function () {
checkThrows("SyntaxError", "`${{a: 1,, b: 2}}`");
});

testCase(2, function () {
checkThrows("SyntaxError", "`${{f(){-} - {}}`");
});

testCase(3, function () {
checkThrows("SyntaxError", "for (;1-;) {}");
});

testCase(4, function () {
var str = String(str); checkEval(str, "undefined");
});

testCase(5, function () {
var t = "123"; t = parseInt(t); checkEval(t, "123");
});

;__ce.end(undefined);
