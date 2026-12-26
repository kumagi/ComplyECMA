/*---
description: jint CatchBindingTests::FinallyCompletionOverridesTheCatchParameterThrow
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

function f() {
  try { throw null; }
  catch ([a]) { return 'catch'; }
  finally { return 'finally'; }
}
checkEval(f(), "finally");

;__ce.end(undefined);
