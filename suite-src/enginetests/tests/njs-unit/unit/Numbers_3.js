/*---
description: njs unit::Numbers_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "1_e1");
});

testCase(1, function () {
checkThrows("SyntaxError", "1e1_");
});

testCase(2, function () {
checkThrows("ReferenceError", function () {
-_1
});
});

testCase(3, function () {
checkThrows("ReferenceError", function () {
_1
});
});

;__ce.end(undefined);
