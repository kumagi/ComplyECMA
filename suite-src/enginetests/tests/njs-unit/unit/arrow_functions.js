/*---
description: njs unit::arrow_functions
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "()");
});

testCase(1, function () {
checkThrows("SyntaxError", "() => ");
});

testCase(2, function () {
checkThrows("SyntaxError", "() => {");
});

testCase(3, function () {
checkThrows("SyntaxError", "a\n => 1");
});

testCase(4, function () {
checkThrows("TypeError", function () {
new (()=>1)
});
});

testCase(7, function () {
checkEval(({f:()=>1, g:()=>2}).f(), "1");
});

testCase(8, function () {
var f = f => {return 1;}; checkEval(f(), "1");
});

testCase(9, function () {
var f = (f) => {return 1;}; checkEval(f(), "1");
});

testCase(10, function () {
var f = (f, a, b) => {return 1;}; checkEval(f(), "1");
});

testCase(11, function () {
var f = () => {return 1;}; checkEval(f(), "1");
});

testCase(12, function () {
checkEval((f => {return 1;})(), "1");
});

testCase(13, function () {
checkEval(((f) => {return 1;})(), "1");
});

testCase(14, function () {
checkEval((((f) => {return 1;}))(), "1");
});

;__ce.end(undefined);
