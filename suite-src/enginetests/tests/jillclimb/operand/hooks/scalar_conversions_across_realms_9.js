/*---
description: jillclimb operand::hooks::scalar_conversions_across_realms_9
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(5e-324 ? +5e-324 : false, "5e-324");


;__ce.end(undefined);
