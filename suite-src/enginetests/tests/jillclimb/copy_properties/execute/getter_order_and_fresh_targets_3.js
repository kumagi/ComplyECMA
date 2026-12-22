/*---
description: jillclimb copy_properties::execute::getter_order_and_fresh_targets_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const t = { ...null, ...undefined, ..."ab", ...{ 1: 9 } };
checkEval(t[0] === "a" && t[1] === 9, "true");


;__ce.end(undefined);
