/*---
description: jillclimb parser::lexical_contexts_11
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "({ m() { super(); } })");

;__ce.end(undefined);
