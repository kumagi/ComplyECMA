/*---
description: jillclimb parser::restricted_expressions_13
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "(...a,) => a");

;__ce.end(undefined);
