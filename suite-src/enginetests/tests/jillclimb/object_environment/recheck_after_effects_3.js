/*---
description: jillclimb object_environment::recheck_after_effects_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let o = {\n    x: 1,\n    get [Symbol.unscopables]() {\n      delete this.x;\n    },\n  },\n  f;\nwith (o)\n  f = function() {\n    \"use strict\";\n    return typeof x;\n  };\ntry {\n  f();\n  false;\n} catch (e) {\n  e instanceof ReferenceError;\n}\n"), "true");

;__ce.end(undefined);
