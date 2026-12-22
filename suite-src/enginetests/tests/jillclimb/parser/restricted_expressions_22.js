/*---
description: jillclimb parser::restricted_expressions_22
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "function* f(){ yield in x; }");

;__ce.end(undefined);
