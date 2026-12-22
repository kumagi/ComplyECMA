/*---
description: jillclimb lower_stmt::statement::labeled_iteration
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("1; \\u0061: do { 2; continue a; } while(false);"), "2");

;__ce.end(undefined);
