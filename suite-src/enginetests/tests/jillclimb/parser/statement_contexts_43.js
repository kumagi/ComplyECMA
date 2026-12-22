/*---
description: jillclimb parser::statement_contexts_43
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "if (x) let\n[a];");

;__ce.end(undefined);
