/*---
description: jillclimb lower_pattern::pattern::object_assignment_order_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
try {
  let { [++n]: x } = null;
} catch {}
checkEval(n, "0");


;__ce.end(undefined);
