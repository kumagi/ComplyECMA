/*---
description: jillclimb lower_stmt::statement::statement_values
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("7;\nL: {\n  break L;\n  0;\n}\n"), "7");

;__ce.end(undefined);
