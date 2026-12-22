/*---
description: jillclimb object_environment::scope_depth_and_completion_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  with (null);\n  false;\n} catch (e) {\n  e instanceof TypeError;\n}\n"), "true");

;__ce.end(undefined);
