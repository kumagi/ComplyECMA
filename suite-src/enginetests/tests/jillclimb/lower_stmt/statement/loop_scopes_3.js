/*---
description: jillclimb lower_stmt::statement::loop_scopes_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let i = 5;
for (const i = 2; i;) { break; }
checkEval(i, "5");


;__ce.end(undefined);
