/*---
description: jillclimb parser::restricted_expressions_23
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "function* f(){ for (var x = yield* in obj); }");

;__ce.end(undefined);
