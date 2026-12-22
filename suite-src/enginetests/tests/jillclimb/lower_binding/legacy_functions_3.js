/*---
description: jillclimb lower_binding::legacy_functions_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
if(false) function f(){} else function f(){return 2} checkEval(f()===2, "true");

;__ce.end(undefined);
