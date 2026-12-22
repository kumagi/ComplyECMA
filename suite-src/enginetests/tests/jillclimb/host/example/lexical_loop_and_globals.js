/*---
description: jillclimb host::example::lexical_loop_and_globals
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let sum = 0;
for (let i = 0; i < 4; i++) sum += i;
checkEval(sum, "6");


;__ce.end(undefined);
