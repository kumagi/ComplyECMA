/*---
description: jillclimb operand::hooks::scalar_conversions_across_realms_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(-0 ? false : +(-0), "0");


;__ce.end(undefined);
