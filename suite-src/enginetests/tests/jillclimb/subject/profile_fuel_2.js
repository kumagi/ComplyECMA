/*---
description: jillclimb subject::profile_fuel_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const a = "x".repeat(300000), b = a + "b";
for (let i = 0; i < 200; ++i) if (!(a < b)) throw 1;
checkEval(3, "3");


;__ce.end(undefined);
