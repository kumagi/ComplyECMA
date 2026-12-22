/*---
description: jillclimb lower_ref::required_completion_values
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let obj = { n: 4 }; for (let i=0;i<2;i++) (obj.n++);"), "5");

;__ce.end(undefined);
