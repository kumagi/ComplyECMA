/*---
description: jillclimb lower_iteration::iteration::iteration_resources_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  for (using x of it) { x = null; }\n} catch (e) {\n  e.name === \"TypeError\" ? log : 0;\n}\n"), "0");

;__ce.end(undefined);
