/*---
description: jillclimb lower_try::completion::completions_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("A: {\n  try {\n    7;\n    break A;\n  } finally {\n    1;\n  }\n  9;\n}\n"), "7");

;__ce.end(undefined);
