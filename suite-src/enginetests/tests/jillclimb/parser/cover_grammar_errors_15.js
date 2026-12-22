/*---
description: jillclimb parser::cover_grammar_errors_15
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "a?.b.c = 1");

;__ce.end(undefined);
