/*---
description: jillclimb tail_call::strict_returns_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(n) {
  "use strict";
  return n ? eval(n - 1) : 7;
}
globalThis.eval = f;
checkEval(f(128), "7");


;__ce.end(undefined);
