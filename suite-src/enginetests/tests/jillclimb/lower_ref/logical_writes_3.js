/*---
description: jillclimb lower_ref::logical_writes_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = { x: 0 }, n = 0;
a.x ??= ++n;
let v = (a.x ||= n += 3);
checkEval(a.x * 100 + v * 10 + n, "333");


;__ce.end(undefined);
