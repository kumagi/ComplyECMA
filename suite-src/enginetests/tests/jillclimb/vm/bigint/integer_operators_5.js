/*---
description: jillclimb vm::bigint::integer_operators_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(-1n < -0.5 && 9007199254740993n > 9007199254740992, "true");


;__ce.end(undefined);
