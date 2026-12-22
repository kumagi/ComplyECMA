/*---
description: jillclimb lower_ref::forbidden_call_targets_12
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "++(new f())");

;__ce.end(undefined);
