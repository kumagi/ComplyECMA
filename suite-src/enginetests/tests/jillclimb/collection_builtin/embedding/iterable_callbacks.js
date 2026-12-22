/*---
description: jillclimb collection_builtin::embedding::iterable_callbacks
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let set = new Set([1, 2, 2, 3]);
let m = new Map([[1, 4]]);
let groups = Map.groupBy(set, (v, i) => i % 2);
set.forEach(x => {
  if (x === 1) set.add(4);
  m.set(x, x * 2);
});
checkEval(m.get(4) + groups.get(0)[1], "11");


;__ce.end(undefined);
