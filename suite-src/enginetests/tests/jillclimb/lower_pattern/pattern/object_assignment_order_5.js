/*---
description: jillclimb lower_pattern::pattern::object_assignment_order_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let x = 7;
try {
  let { x = x } = {};
} catch {
  x++;
}
checkEval(x, "8");


;__ce.end(undefined);
