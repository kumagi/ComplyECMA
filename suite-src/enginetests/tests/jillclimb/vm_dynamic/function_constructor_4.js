/*---
description: jillclimb vm_dynamic::function_constructor_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Function("return typeof anonymous")() === "undefined", "true");


;__ce.end(undefined);
