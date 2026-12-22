/*---
description: jillclimb vm::bigint::integer_operators_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((1n << 128n) - 1n === 0xffffffffffffffffffffffffffffffffn, "true");


;__ce.end(undefined);
