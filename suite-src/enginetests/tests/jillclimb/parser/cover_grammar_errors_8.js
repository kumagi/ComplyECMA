/*---
description: jillclimb parser::cover_grammar_errors_8
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "({\\u005f_proto__: x, __proto__: y})");

;__ce.end(undefined);
