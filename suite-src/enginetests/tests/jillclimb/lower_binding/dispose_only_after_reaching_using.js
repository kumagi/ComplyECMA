/*---
description: jillclimb lower_binding::dispose_only_after_reaching_using
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("\"use strict\";\nfunction f(n) {\n  if (n) return f(n - 1);\n  using r = null;\n  return f(0);\n}\n"), "use strict");

;__ce.end(undefined);
