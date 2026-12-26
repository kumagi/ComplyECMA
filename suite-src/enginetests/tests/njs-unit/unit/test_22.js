/*---
description: njs unit::test_22
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = 1; checkEval(a = a + (a = 2), "3");
});

testCase(1, function () {
var a = 1; checkEval(a += (a = 2), "3");
});

testCase(2, function () {
var a = b = 1; var b; checkEval(a +' '+ b, "1 1");
});

testCase(3, function () {
var a 
 if (!a) a = 3; checkEval(a, "3");
});

testCase(4, function () {
checkThrows("SyntaxError", "for (a ? (b) : c in d; false;);");
});

testCase(5, function () {
checkThrows("SyntaxError", "for (a ? b : c in d; false;);");
});

testCase(6, function () {
var a=1,b=2,c=3; for (a ? (b) : c; false;) break; checkEval(a, "1");
});

testCase(7, function () {
var a=1; for (a, (1 in {});;) break; checkEval(a, "1");
});

testCase(8, function () {
var a=1; for (a, `${1 in {}}`;;) break; checkEval(a, "1");
});

testCase(9, function () {
var a=1; for (a, function(){ return 1 in {} };;) break; checkEval(a, "1");
});

testCase(10, function () {
checkThrows("SyntaxError", "for (a, [1], b in c;;) break;");
});

testCase(11, function () {
checkThrows("SyntaxError", "for (a, `${1}`, b in c;;) break;");
});

testCase(12, function () {
checkEval(void 0, "undefined");
});

;__ce.end(undefined);
