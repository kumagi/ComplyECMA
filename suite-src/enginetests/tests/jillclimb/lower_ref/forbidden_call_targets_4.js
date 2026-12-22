/*---
description: jillclimb lower_ref::forbidden_call_targets_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "(f()) &&= 0");

;__ce.end(undefined);
