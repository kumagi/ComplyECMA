/*---
description: jillclimb vm_dynamic::function_constructor_9
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
globalThis.anonymous = 3;
checkEval(Function("return anonymous")() === 3, "true");


;__ce.end(undefined);
