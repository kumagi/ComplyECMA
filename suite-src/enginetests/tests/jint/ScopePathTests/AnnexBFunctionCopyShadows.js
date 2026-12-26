/*---
description: jint ScopePathTests::AnnexBFunctionCopyShadows
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function outer() {
  var f = () => 'outer';
  const mid = function (declare) {
    const read = () => typeof f === 'function' ? f() : 'none';
    const before = read();
    if (declare) { function f() { return 'block'; } }
    return before + '/' + read();
  };
  return mid(false) + ',' + mid(true) + ',' + mid(false);
}
checkEval(outer(), "none/none,none/block,none/none");

;__ce.end(undefined);
