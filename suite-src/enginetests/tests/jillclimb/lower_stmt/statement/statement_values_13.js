/*---
description: jillclimb lower_stmt::statement::statement_values_13
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("1;\nX: break X;\n"), "1");

;__ce.end(undefined);
