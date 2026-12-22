/*---
description: jillclimb vm_generator::frame_budget_survives_suspension_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  f();\n} catch (e) {\n  0;\n}\n"), "0");

;__ce.end(undefined);
