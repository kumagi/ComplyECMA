/*---
description: jillclimb lower_iteration::iteration::call_target
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n=0; function f(){n++} for(f() in null); for(f() of []); checkEval(n===0, "true");

;__ce.end(undefined);
