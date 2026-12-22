/*---
description: jillclimb lower_function::parameter_store_strictness_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("\"use strict\";\nfunction f(x) {\n  return x;\n}\n"), "use strict");

;__ce.end(undefined);
