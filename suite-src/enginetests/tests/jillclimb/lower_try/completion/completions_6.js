/*---
description: jillclimb lower_try::completion::completions_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  try {\n    throw 1;\n  } catch {\n    throw 2;\n  } finally {\n    3;\n  }\n} catch {\n  4;\n}\n"), "4");

;__ce.end(undefined);
