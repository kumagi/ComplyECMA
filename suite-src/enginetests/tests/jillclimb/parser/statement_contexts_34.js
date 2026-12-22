/*---
description: jillclimb parser::statement_contexts_34
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "a: ; if (true) break a;");

;__ce.end(undefined);
