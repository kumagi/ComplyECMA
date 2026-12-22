/*---
description: jillclimb array_edit::mutations_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = [1, , , 4, 5];
let item = {};
checkEval(a.fill(item, -4, -1) === a && a[1] === item && a[3] === item && a[4] === 5
  && a.reverse() === a && a[0] === 5 && a[4] === 1 && a[2] === item, "true");


;__ce.end(undefined);
