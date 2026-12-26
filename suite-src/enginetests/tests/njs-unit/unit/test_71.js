/*---
description: njs unit::test_71
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("ReferenceError", function () {
switch(true) {case false: let x = 1; default: x = 2}
});
});

testCase(1, function () {
let res;switch(true) {case true: let x = 1; default: x = 2; res = x} checkEval(res, "2");
});

testCase(2, function () {
checkThrows("SyntaxError", "let null");
});

testCase(3, function () {
checkThrows("SyntaxError", "let continue");
});

testCase(5, function () {
let a = 1; checkEval(globalThis.a, "undefined");
});

testCase(6, function () {
checkThrows("ReferenceError", function () {
if (false) {x = 2} else {x = 1} let x;
});
});

testCase(7, function () {
checkThrows("SyntaxError", "let let");
});

;__ce.end(undefined);
