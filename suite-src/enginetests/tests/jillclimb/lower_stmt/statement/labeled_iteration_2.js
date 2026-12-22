/*---
description: jillclimb lower_stmt::statement::labeled_iteration_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("1;\na: b: do {\n  switch (1) {\n    case 1:\n      3;\n      continue a;\n  }\n} while (false);\n"), "3");

;__ce.end(undefined);
