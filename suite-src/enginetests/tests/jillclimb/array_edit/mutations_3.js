/*---
description: jillclimb array_edit::mutations_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = [, 2, , 4];
a.reverse();
checkEval(a[0] === 4 && !(1 in a) && a[2] === 2 && !(3 in a), "true");


;__ce.end(undefined);
