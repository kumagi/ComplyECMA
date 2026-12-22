/*---
description: jillclimb array_join::public::to_string
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = [1, [2, 3], 4];
checkEval(a.toString() === "1,2,3,4", "true");


;__ce.end(undefined);
