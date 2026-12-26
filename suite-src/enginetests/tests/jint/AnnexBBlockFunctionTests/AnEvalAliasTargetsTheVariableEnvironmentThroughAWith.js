/*---
description: jint AnnexBBlockFunctionTests::AnEvalAliasTargetsTheVariableEnvironmentThroughAWith
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function f() {
  function g() { return 'outer-g'; }
  var o = { g: function () { return 'with-g'; } };
  with (o) {
    eval('{ function g() { return "eval-g"; } }');
  }
  return g() + ',' + o.g();
})(), "eval-g,with-g");

;__ce.end(undefined);
