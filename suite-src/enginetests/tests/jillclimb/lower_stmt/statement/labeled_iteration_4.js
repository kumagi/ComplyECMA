/*---
description: jillclimb lower_stmt::statement::labeled_iteration_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("X: do {\n  while (true) {\n    4;\n    continue X;\n  }\n} while (false);\n"), "4");

;__ce.end(undefined);
