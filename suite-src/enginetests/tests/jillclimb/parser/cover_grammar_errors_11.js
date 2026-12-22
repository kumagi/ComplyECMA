/*---
description: jillclimb parser::cover_grammar_errors_11
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "({...o.x}) => 0");

;__ce.end(undefined);
