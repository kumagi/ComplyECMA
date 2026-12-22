/*---
description: jillclimb vm::bigint::integer_operators_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(-11n / 3n === -3n && -11n % 3n === -2n, "true");


;__ce.end(undefined);
