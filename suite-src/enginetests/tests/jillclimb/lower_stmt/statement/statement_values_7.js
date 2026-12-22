/*---
description: jillclimb lower_stmt::statement::statement_values_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("1; if(false) 2; else {3; ;}"), "3");

;__ce.end(undefined);
