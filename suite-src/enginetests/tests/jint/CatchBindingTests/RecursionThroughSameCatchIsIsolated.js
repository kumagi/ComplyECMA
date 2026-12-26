/*---
description: jint CatchBindingTests::RecursionThroughSameCatchIsIsolated
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

function rec(n) {
  try { throw n; } catch (e) {
    if (e > 0) { return e + rec(e - 1); }
    return 0;
  }
}
checkEval(rec(3), "6");

;__ce.end(undefined);
