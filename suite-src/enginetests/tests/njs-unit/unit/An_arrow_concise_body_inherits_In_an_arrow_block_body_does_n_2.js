/*---
description: njs unit::An_arrow_concise_body_inherits_In_an_arrow_block_body_does_n_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "for(1;;)for(-x;;)fr({-x;;)f");
});

testCase(1, function () {
checkThrows("SyntaxError", "for(i;;)for(-new+3;;)break;");
});

testCase(2, function () {
checkThrows("SyntaxError", "for(function(){r({/a/;0;1)1");
});

testCase(3, function () {
checkThrows("SyntaxError", "for(a(function(){r({/a/;0;1)1");
});

testCase(5, function () {
checkThrows("SyntaxError", "for({/a/;0;1)1");
});

testCase(6, function () {
for(function f(){}.x in {a:1}); checkEval(1, "1");
});

testCase(7, function () {
var o={}; for(function(){return o}().x in {a:1,b:2}); checkEval(o.x, "b");
});

testCase(9, function () {
var a=0; for(-a;;)break; checkEval(a, "0");
});

testCase(10, function () {
var a=0; for(typeof a;;)break; checkEval(a, "0");
});

testCase(11, function () {
var a=0; for(++a;;)break; checkEval(a, "1");
});

testCase(12, function () {
var a={b:0}; for(delete a.b;;)break; checkEval(a.b, "undefined");
});

;__ce.end(undefined);
