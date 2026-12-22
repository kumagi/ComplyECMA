/*---
description: jillclimb tail_call::strict_returns
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/
"use strict";
function f(n) {
  return n ? f(n - 1) : 7;
}
checkEval(f(128), "7");


;__ce.end(undefined);
