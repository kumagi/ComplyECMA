/*---
description: jillclimb lower_ref::logical_writes
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
const x = 5, y = 0;
x ||= ++n;
x ??= ++n;
y &&= ++n;
checkEval(n, "0");


;__ce.end(undefined);
