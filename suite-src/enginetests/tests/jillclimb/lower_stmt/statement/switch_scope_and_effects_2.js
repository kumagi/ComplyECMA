/*---
description: jillclimb lower_stmt::statement::switch_scope_and_effects_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let x = 1;\ntry {\n  switch (x) {\n    case x:\n      2;\n      break;\n    default:\n      let x;\n  }\n} catch {\n  3;\n}\n"), "3");

;__ce.end(undefined);
