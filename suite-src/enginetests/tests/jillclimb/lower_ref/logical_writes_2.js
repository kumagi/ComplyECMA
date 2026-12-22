/*---
description: jillclimb lower_ref::logical_writes_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
const x = 5;
try {
  x &&= ++n;
} catch {
  n += x;
}
checkEval(n, "6");


;__ce.end(undefined);
