/*---
description: jillclimb lower_stmt::statement::switch_dispatch_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("switch (0 / 0) {\n  case 0 / 0:\n    1;\n    break;\n  default:\n    2;\n}\n"), "2");

;__ce.end(undefined);
