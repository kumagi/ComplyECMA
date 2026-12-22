/*---
description: jillclimb number_builtin::hooks::constructor_and_predicates
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Number() === 0 && Number.isNaN(Number(undefined)), "true");


;__ce.end(undefined);
