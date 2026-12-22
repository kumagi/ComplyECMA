/*---
description: jillclimb operand::hooks::recursive_membership_trap
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let remaining = 240;\nconst p = new Proxy(\n  {},\n  {\n    has(t, k) {\n      return --remaining === 0 || (k in p);\n    },\n  },\n);\ntry {\n  (\"key\" in p) && remaining === 0;\n} catch (e) {\n  false;\n}\n"), "true");

;__ce.end(undefined);
