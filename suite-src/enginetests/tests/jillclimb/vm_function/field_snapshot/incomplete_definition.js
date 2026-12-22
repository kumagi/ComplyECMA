/*---
description: jillclimb vm_function::field_snapshot::incomplete_definition
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let n = 0;\ntry {\n  class C {\n    [++n] = 0;\n    [missing] = 1;\n  }\n} catch (e) {\n  n += 2;\n}\n"), "3");

;__ce.end(undefined);
