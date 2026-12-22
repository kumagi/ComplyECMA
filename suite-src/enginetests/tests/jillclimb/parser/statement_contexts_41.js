/*---
description: jillclimb parser::statement_contexts_41
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "if (x) a: b: function f() {}");

;__ce.end(undefined);
