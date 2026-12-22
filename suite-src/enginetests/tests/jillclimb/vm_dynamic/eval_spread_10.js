/*---
description: jillclimb vm_dynamic::eval_spread_10
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(eval(...[]) === undefined && eval(...[1, "source"]) === 1, "true");


;__ce.end(undefined);
