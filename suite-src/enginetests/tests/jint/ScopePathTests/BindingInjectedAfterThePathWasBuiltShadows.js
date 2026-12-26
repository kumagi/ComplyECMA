/*---
description: jint ScopePathTests::BindingInjectedAfterThePathWasBuiltShadows
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function outer() {
  var x = 'outer';
  const mid = function (code) { const read = function () { return x; }; const before = read(); eval(code); return before + '/' + read(); };
  return mid('') + ',' + mid('var x = "mid"') + ',' + mid('');
}
checkEval(outer(), "outer/outer,outer/mid,outer/outer");

;__ce.end(undefined);
