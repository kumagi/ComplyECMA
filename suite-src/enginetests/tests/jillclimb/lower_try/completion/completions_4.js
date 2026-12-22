/*---
description: jillclimb lower_try::completion::completions_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("A: do {\n  try {\n    throw 1;\n  } finally {\n    8;\n    continue A;\n  }\n} while (false);\n"), "8");

;__ce.end(undefined);
