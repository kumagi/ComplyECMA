/*---
description: jillclimb frames::providers::language_call_limit_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/
"use strict";
function tail(n) {
  if (n) return tail(n - 1);
  return 42;
}
checkEval(tail(30), "42");


;__ce.end(undefined);
