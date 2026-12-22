/*---
description: jillclimb vm_dynamic::dynamic_literals_on_small_stack_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(eval("true ? +1.00000000000000012 : 2"), "1.0000000000000002");


;__ce.end(undefined);
