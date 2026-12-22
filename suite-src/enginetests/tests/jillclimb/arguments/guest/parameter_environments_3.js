/*---
description: jillclimb arguments::guest::parameter_environments_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(x,\u0078){x=4;arguments[0]=3;return x+arguments[1]} checkEval(f(1,2), "8");

;__ce.end(undefined);
