/*---
description: jillclimb lower_stmt::statement::classic_loop_resources_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("for (using x = null;;) {\n  7;\n  break;\n}\n"), "7");

;__ce.end(undefined);
