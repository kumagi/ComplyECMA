/*---
description: jint ScopePathTests::BindingInjectedBeforeThePathWasBuiltShadows
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function outer() {
  var x = 'outer';
  // A function expression, not a declaration: a declaration would keep outer off fixed slots.
  const mid = function (code) { eval(code); return function () { return x; }; };
  const a = mid('var x = "mid"');
  const b = mid('');
  const first = b();
  return first + ',' + a() + ',' + b() + ',' + a();
}
checkEval(outer(), "outer,mid,outer,mid");

;__ce.end(undefined);
