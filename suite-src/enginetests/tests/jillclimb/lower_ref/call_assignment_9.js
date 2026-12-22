/*---
description: jillclimb lower_ref::call_assignment_9
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(){return {x:1}} checkEval((f().x) += 4, "5");

;__ce.end(undefined);
