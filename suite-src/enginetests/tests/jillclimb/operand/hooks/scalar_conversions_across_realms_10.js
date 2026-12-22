/*---
description: jillclimb operand::hooks::scalar_conversions_across_realms_10
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(-1 / 0 ? -(-1 / 0) : false, "Infinity");


;__ce.end(undefined);
