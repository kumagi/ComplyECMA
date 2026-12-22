/*---
description: jillclimb lower_binding::dispose_only_after_reaching_using_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("{\n  false;\n  true;\n  using x = null;\n  using y = null;\n}\n"), "true");

;__ce.end(undefined);
