/*---
description: jillclimb parser::statement_contexts_33
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "a: b: { while (true) continue a; }");

;__ce.end(undefined);
