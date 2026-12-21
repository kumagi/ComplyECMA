/*---
description: go-quickjs TestGlobalLexicalCollisions
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(8, function () {
let h = 1
;
var i = 2; checkEval(h + i, "3");
});

testCase(9, function () {
let j = 1
;
checkEval((0, eval)("{ let j = 2 }"), "undefined");
});

testCase(10, function () {
let k = 1
;
checkEval((function () { let k = 2 })(), "undefined");
});

testCase(11, function () {
let l = 1
;
eval("let l = 2"); checkEval(l, "1");
});

;__ce.end(undefined);
