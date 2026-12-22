/*---
description: jillclimb lower_pattern::pattern::object_assignment_order_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
const { x = ++n, y = ++n } = { x: null };
checkEval(x === null ? y : 0, "1");


;__ce.end(undefined);
