/*---
description: jillclimb parser::restricted_expressions_16
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "x\n=> x");

;__ce.end(undefined);
