/*---
description: jillclimb vm::bigint::integer_operators_10
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval("x" + -5n === "x-5" && -5n + "y" === "-5y", "true");


;__ce.end(undefined);
