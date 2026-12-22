/*---
description: jillclimb lower_iteration::iteration::binding_head_effects
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let x = null, n = 1;
try {
  for (const { a: x } in x);
} catch {
  n += 2;
}
checkEval(n, "3");


;__ce.end(undefined);
