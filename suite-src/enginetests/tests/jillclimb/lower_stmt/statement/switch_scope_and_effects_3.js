/*---
description: jillclimb lower_stmt::statement::switch_scope_and_effects_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
switch (2) {
  case ++n:
    break;
  default:
    n += 100;
  case ++n:
    n *= 10;
  case ++n:
    n += 3;
}
checkEval(n, "23");


;__ce.end(undefined);
