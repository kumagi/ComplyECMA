/*---
description: njs unit::Legacy_Octal_Numbers_are_deprecated_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "0B1__1");
});

testCase(1, function () {
checkThrows("SyntaxError", "0b11_");
});

testCase(2, function () {
checkThrows("SyntaxError", "0b1.1");
});

;__ce.end(undefined);
