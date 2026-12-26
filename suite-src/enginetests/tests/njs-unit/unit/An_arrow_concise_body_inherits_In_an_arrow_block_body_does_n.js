/*---
description: njs unit::An_arrow_concise_body_inherits_In_an_arrow_block_body_does_n
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "for (x => 1 in {};;) break;");
});

testCase(1, function () {
checkThrows("SyntaxError", "for (x => x, 1 in {};;) break;");
});

testCase(2, function () {
var a=1; for (x => { return 1 in {} };;) break; checkEval(a, "1");
});

testCase(3, function () {
checkEval(evalText("for (true ? 0 in {}: 0; false; ) ;"), "undefined");
});

testCase(4, function () {
checkThrows("SyntaxError", "for (true ? 0 : 0 in {}; false; ) ;");
});

testCase(5, function () {
checkThrows("SyntaxError", "for ((a in b)) {}");
});

testCase(6, function () {
var a='a', b={b:1}; for ((a in b); ; ) {break}; checkEval(a, "a");
});

testCase(7, function () {
checkEval(evalText("for ((a,b,c) => {};;) {break}"), "undefined");
});

testCase(8, function () {
checkThrows("SyntaxError", "for(I in``[)8");
});

testCase(9, function () {
checkThrows("SyntaxError", "for(9A=>>");
});

testCase(10, function () {
checkThrows("SyntaxError", "for(A?{,");
});

testCase(11, function () {
checkThrows("SyntaxError", "for(Symbol(A=>A+       in 'A') P/$");
});

testCase(12, function () {
checkThrows("SyntaxError", "for (a(b * in d) ;");
});

testCase(13, function () {
checkThrows("SyntaxError", "for(c=let c");
});

testCase(14, function () {
checkThrows("SyntaxError", "for(var``>0; 0 ;) ;");
});

;__ce.end(undefined);
