/*---
description: jillclimb vm::bigint::integer_operators_9
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(0x41n == "065" && 1n != "1.0" && !(1n < "1.0"), "true");


;__ce.end(undefined);
