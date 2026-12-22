/*---
description: jillclimb lower_ref::member_capture
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = { x: 2 }, b = a, k = "x";
a[k] += (a = {}, k = "y", a[k] = 5);
checkEval(b.x * 10 + a.y, "75");


;__ce.end(undefined);
