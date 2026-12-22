/*---
description: jillclimb parser::eval_lexical_context_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "()=>super.x");

;__ce.end(undefined);
