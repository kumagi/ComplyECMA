/*---
description: jillclimb lower_iteration::iteration::call_target_denial
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try{for(Date.now() of [1]);}catch(e){0}"), "0");

;__ce.end(undefined);
