/*---
description: jillclimb lower_member::malformed_member_operands_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(delete ({})[1], "true");

;__ce.end(undefined);
