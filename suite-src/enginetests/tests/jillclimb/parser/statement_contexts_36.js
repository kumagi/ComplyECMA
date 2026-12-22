/*---
description: jillclimb parser::statement_contexts_36
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "while (true) { function f() { continue; } }");

;__ce.end(undefined);
