/*---
description: jillclimb array_builtin::public::searches
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = new Array(4);
a[1] = undefined;
a[2] = NaN;
checkEval(Array.isArray(a) && a.includes(NaN) && a.includes(undefined, 3)
  && a.indexOf(NaN) === -1 && a.indexOf(undefined) === 1
  && a.lastIndexOf(undefined) === 1, "true");


;__ce.end(undefined);
