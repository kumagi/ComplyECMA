/*---
description: jillclimb tail_call::strict_returns_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/
"use strict";
function f(n) {
  if (!n) return 7;
  try {
    return 8;
  } finally {
    return f(n - 1);
  }
}
checkEval(f(128), "7");


;__ce.end(undefined);
