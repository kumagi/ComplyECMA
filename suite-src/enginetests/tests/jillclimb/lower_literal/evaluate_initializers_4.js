/*---
description: jillclimb lower_literal::evaluate_initializers_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let p = { x: 11 };
let o = { "\x5f_proto__": p, ["__proto__"]: 22 };
checkEval(o.x + o.__proto__, "33");


;__ce.end(undefined);
