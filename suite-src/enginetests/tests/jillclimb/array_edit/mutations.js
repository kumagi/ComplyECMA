/*---
description: jillclimb array_edit::mutations
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = [1, 2, , 4];
checkEval(a.copyWithin(1, 0) === a
  && a[0] === 1 && a[1] === 1 && a[2] === 2 && !(3 in a)
  && a.copyWithin(0, -2) === a && a[0] === 2 && !(1 in a), "true");


;__ce.end(undefined);
