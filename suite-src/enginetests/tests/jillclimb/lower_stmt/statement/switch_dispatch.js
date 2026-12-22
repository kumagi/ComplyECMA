/*---
description: jillclimb lower_stmt::statement::switch_dispatch
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("switch (1) {\n  default:\n    2;\n    break;\n  case 1:\n    3;\n    break;\n}\n"), "3");

;__ce.end(undefined);
