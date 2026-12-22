/*---
description: jillclimb vm_dynamic::restored_eval_closure_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  a.capture()(a);\n} catch (e) {\n  -1;\n}\n"), "-1");

;__ce.end(undefined);
