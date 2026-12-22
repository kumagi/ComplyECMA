/*---
description: jillclimb vm_dynamic::regexp_numeric_input
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Function("return /42/.test(42) && /[0-9]/v.test(42) ? 42 : 0")(), "42");


;__ce.end(undefined);
