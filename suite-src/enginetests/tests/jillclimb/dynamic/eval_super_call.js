/*---
description: jillclimb dynamic::eval_super_call
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "super(a(), b())");

;__ce.end(undefined);
