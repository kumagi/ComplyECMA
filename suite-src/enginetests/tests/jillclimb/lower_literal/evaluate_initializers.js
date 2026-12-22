/*---
description: jillclimb lower_literal::evaluate_initializers
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = [, 3, ,];
checkEval(a.length + a[1], "6");


;__ce.end(undefined);
