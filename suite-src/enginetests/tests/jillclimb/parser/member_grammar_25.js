/*---
description: jillclimb parser::member_grammar_25
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "x?.y\n`broken`");

;__ce.end(undefined);
