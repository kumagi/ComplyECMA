/*---
description: jillclimb object_environment::recheck_after_effects_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let x = 2, o = { x: 1 }, f;\nwith (o)\n  f = function() {\n    \"use strict\";\n    x = (delete o.x, 3);\n  };\ntry {\n  f();\n  false;\n} catch (e) {\n  e instanceof ReferenceError && x === 2 && !(\"x\" in o);\n}\n"), "true");

;__ce.end(undefined);
