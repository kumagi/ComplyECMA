/*---
description: jillclimb lower_binding::dispose_only_after_reaching_using_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("true;\n{\n  using x = null;\n}\n"), "true");

;__ce.end(undefined);
