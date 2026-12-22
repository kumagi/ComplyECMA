/*---
description: jillclimb lower_stmt::statement::switch_dispatch_9
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("switch(1){case 1:3; case 2:; default:;}"), "3");

;__ce.end(undefined);
