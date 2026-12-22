/*---
description: jillclimb tail_call::nested_handler_protects_return
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/
"use strict";
function tail(n) {
  if (n) return tail(n - 1);
  throw 31;
}
function caller() {
  try {
    try {
      throw 1;
    } catch {
      return tail(16);
    }
  } catch (e) {
    return e + 1;
  }
}
checkEval(caller(), "32");


;__ce.end(undefined);
