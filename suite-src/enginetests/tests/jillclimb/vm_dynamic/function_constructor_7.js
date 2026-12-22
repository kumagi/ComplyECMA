/*---
description: jillclimb vm_dynamic::function_constructor_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Function("x //param", "return x //body")(6) === 6
, "true");


;__ce.end(undefined);
