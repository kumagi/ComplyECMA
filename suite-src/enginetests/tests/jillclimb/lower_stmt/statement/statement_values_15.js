/*---
description: jillclimb lower_stmt::statement::statement_values_15
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("1;\nX: {\n  2;\n  break X;\n  3;\n}\n"), "2");

;__ce.end(undefined);
