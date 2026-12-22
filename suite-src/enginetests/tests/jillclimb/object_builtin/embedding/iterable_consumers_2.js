/*---
description: jillclimb object_builtin::embedding::iterable_consumers_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let sym = Symbol();
let groups = Object.groupBy([5, 6, 7], (v, i) => i === 1 ? sym : -0);
checkEval(Object.getPrototypeOf(groups) === null && groups[sym][0] === 6
  && groups[0][0] === 5 && groups[0][1] === 7 && groups[0].length === 2, "true");


;__ce.end(undefined);
