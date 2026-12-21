/*---
description: lumen tests::eval_direct_and_indirect
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
eval('1 + 2 * 3')
;
checkEval(eval('var q = 41; q + 1'), "42");
var x = 10; checkEval(eval('x + 5'), "15");
function f(){ var local = 7; return eval('local * 2'); } checkEval(f(), "14");
checkEval(eval(42), "42");
var e = eval; checkEval(e('100'), "100");
});

testCase(1, function () {
checkThrows("SyntaxError", "eval('var = =')");
});

;__ce.end(undefined);
