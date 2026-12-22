/*---
description: jillclimb vm::bigint::integer_operators_11
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let x = 2n;
checkEval(x++ === 2n && --x === 2n && ~x === -3n, "true");


;__ce.end(undefined);
