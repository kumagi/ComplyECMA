/*---
description: jillclimb lower_pattern::pattern::object_assignment_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let o = { x: 1 }, dst = {};
({ x: dst[o.x = 7] } = o);
checkEval(dst[7], "7");


;__ce.end(undefined);
