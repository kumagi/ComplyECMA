/*---
description: jillclimb parser::restricted_expressions_18
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "x ? y,z : w");

;__ce.end(undefined);
