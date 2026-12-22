/*---
description: jillclimb lower_stmt::statement::statement_values_9
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("1;\nwhile (true) {\n  2;\n  break;\n}\n"), "2");

;__ce.end(undefined);
