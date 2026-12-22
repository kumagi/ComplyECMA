/*---
description: jillclimb lower_ref::member_capture_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let k = 0, a = { 0: 7, 1: 3 };
let n = a[k++]++ + ++a[k++];
checkEval(n * 1000 + a[0] * 100 + a[1] * 10 + k, "11842");


;__ce.end(undefined);
