/*---
description: jillclimb oracles::differential::computed_reference_effects_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let n = 0,\n  k = {\n    toString() {\n      n++;\n      return \"x\";\n    },\n  },\n  o = null;\ntry {\n  o[k] = ++n;\n  false;\n} catch (e) {\n  e instanceof TypeError && n === 1;\n}\n"), "true");

;__ce.end(undefined);
