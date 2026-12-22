/*---
description: jillclimb snapshot_examples::round_trip::aliases_survive_in_isolation
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let left = {};
let right = left;
left.count = 41;
checkEval(right.count, "41");


;__ce.end(undefined);
