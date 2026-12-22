/*---
description: jillclimb lower_pattern::pattern::object_assignment_order_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0, dst = {}, o = {};
let r = ({ [++n]: dst[++n] = ++n } = o);
checkEval(r === o ? dst[2] : 0, "3");


;__ce.end(undefined);
