/*---
description: lumen tests::unicode_identifiers
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var Å=1; Å
;
var αβ=2; checkEval(αβ, "2");
var _̀=3; checkEval(_̀, "3");
var $x=4; checkEval($x, "4");
var 中文=5; checkEval(中文, "5");
var a‍b=6; checkEval(a‍b, "6");
});

testCase(1, function () {
checkThrows("SyntaxError", "var ̀x=1");
});

;__ce.end(undefined);
