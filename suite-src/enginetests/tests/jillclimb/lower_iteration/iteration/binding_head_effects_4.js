/*---
description: jillclimb lower_iteration::iteration::binding_head_effects_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let x = 1;
try {
  for ({ a: x } of null);
} catch {
  x = 4;
}
checkEval(x, "4");


;__ce.end(undefined);
