/*---
description: lumen tests::with_statement
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o={a:10}; with(o){ a; }
;
function f(){ var o={a:1}; with(o){ return a; } } checkEval(f(), "1");
var o={x:1}; with(o){ x = 5; } checkEval(o.x, "5");
var a=99; var o={a:1}; with(o){ a; }
;
checkEval((0, eval)("var a=99; var o={b:1}; with(o){ a; }"), "99");
});

testCase(1, function () {
checkThrows("SyntaxError", "'use strict'; with({}){}");
});

;__ce.end(undefined);
