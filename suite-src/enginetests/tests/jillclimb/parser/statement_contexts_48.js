/*---
description: jillclimb parser::statement_contexts_48
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "for (a of x,y);");

;__ce.end(undefined);
