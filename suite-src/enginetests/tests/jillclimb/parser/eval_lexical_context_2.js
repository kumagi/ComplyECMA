/*---
description: jillclimb parser::eval_lexical_context_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "()=>new.target");

;__ce.end(undefined);
