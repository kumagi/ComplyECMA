/*---
description: jillclimb parser::cover_grammar_errors_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "({__proto__: x, '\\x5f_proto__': y})");

;__ce.end(undefined);
