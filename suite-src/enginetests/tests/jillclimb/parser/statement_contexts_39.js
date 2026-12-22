/*---
description: jillclimb parser::statement_contexts_39
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "a: while (true) { function f() { break a; } }");

;__ce.end(undefined);
