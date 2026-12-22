/*---
description: jillclimb lower_stmt::statement::switch_dispatch_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("switch (9) {\n  case 1:\n    2;\n    break;\n  default:\n    3;\n  case 2:\n    4;\n}\n"), "4");

;__ce.end(undefined);
