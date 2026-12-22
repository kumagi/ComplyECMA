/*---
description: jillclimb tail_call::protected_calls_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/
"use strict";
function f(n) {
  try {
    return n && f(n - 1);
  } finally {
  }
}
checkEval(f(128), "0");


;__ce.end(undefined);
