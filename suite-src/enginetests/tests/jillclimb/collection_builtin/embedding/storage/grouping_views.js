/*---
description: jillclimb collection_builtin::embedding::storage::grouping_views
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const key = {}, a = { key }, b = { key }, c = { key: {} };
const groups = Map.groupBy([a, c, b], obj => obj.key);
const first = groups.getOrInsert(key, false);
checkEval(groups.size === 2 && first.length === 2
  && first[0] === a && first[1] === b && groups.get(c.key)[0] === c, "true");


;__ce.end(undefined);
