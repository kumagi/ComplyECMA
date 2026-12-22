/*---
description: jillclimb tail_call::protected_calls_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/
"use strict";
function f(n) {
  return n && 1 + f(n - 1);
}
checkEval(f(128), "128");


;__ce.end(undefined);
