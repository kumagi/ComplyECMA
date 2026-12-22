/*---
description: jillclimb object_environment::scope_depth_and_completion_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let first, second;
with ("xy") {
  first = valueOf();
  second = length;
}
checkEval(first === "xy" && second === 2, "true");


;__ce.end(undefined);
