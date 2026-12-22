/*---
description: jillclimb lower_try::completion::completions_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  throw 1;\n} catch {\n  2;\n} finally {\n  3;\n}\n"), "2");

;__ce.end(undefined);
