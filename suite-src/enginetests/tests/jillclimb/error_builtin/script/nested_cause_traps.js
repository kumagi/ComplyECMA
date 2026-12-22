/*---
description: jillclimb error_builtin::script::nested_cause_traps
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let remaining = 48;\nconst opts = new Proxy(\n  {},\n  {\n    has() {\n      return true;\n    },\n    get() {\n      return --remaining ? Error(\"n\", opts).cause : \"last\";\n    },\n  },\n);\ntry {\n  Error(\"n\", opts).cause === \"last\";\n} catch (e) {\n  false;\n}\n"), "true");

;__ce.end(undefined);
