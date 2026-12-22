/*---
description: jillclimb lower_ref::typeof_reference_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  typeof (0, absent);\n} catch {\n  2;\n}\n"), "2");

;__ce.end(undefined);
