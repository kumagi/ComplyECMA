/*---
description: jillclimb lower_stmt::statement::switch_scope_and_effects
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let x = 1;\nswitch (x) {\n  case 1:\n    let x = 2;\n    x;\n    break;\n}\n"), "2");

;__ce.end(undefined);
