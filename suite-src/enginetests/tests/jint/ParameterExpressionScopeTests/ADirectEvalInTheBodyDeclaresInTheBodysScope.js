/*---
description: jint ParameterExpressionScopeTests::ADirectEvalInTheBodyDeclaresInTheBodysScope
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function f(x) { eval('var x'); return x } checkEval(f('kept'), "kept");
});

testCase(1, function () {
function f([x]) { eval('var x'); return x } checkEval(f(['kept']), "kept");
});

;__ce.end(undefined);
