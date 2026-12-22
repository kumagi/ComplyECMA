/*---
description: jillclimb dynamic::eval_super_call_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "() => super(a(), ...xs, b())");

;__ce.end(undefined);
