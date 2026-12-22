/*---
description: jillclimb parser::lexical_contexts_17
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "class C { static { ({arguments}); } }");

;__ce.end(undefined);
