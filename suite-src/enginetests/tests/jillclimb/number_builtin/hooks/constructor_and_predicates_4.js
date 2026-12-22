/*---
description: jillclimb number_builtin::hooks::constructor_and_predicates_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Number(1n << 1024n) === Infinity, "true");


;__ce.end(undefined);
