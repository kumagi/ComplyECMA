/*---
description: jillclimb vm_dynamic::dynamic_literals_on_small_stack
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Function("return (false && absent || (1,2,42))")(), "42");


;__ce.end(undefined);
