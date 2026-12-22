/*---
description: jillclimb object_environment::scope_depth_and_completion_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("7;\nwith ({}) {\n  3;\n  var x;\n}\n"), "3");

;__ce.end(undefined);
