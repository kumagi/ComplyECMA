/*---
description: jillclimb vm_dynamic::eval_spread_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(){let x=17;return (eval)(...[],...['x'])} checkEval(f()===17, "true");

;__ce.end(undefined);
