/*---
description: jillclimb lower_ref::forbidden_call_targets_9
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "for([f()] of []);");

;__ce.end(undefined);
