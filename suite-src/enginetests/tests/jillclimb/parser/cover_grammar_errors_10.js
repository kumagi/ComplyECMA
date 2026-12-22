/*---
description: jillclimb parser::cover_grammar_errors_10
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "({...{x}} = o)");

;__ce.end(undefined);
