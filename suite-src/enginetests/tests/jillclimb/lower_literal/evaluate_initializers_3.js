/*---
description: jillclimb lower_literal::evaluate_initializers_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let k = 0;
let o = { [k = k + 2]: k + 1 };
checkEval(o[2] + k, "5");


;__ce.end(undefined);
