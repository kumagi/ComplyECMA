/*---
description: jillclimb vm_dynamic::dynamic_array_index
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Function("return [1.00000000000000012][0]")(), "1.0000000000000002");


;__ce.end(undefined);
