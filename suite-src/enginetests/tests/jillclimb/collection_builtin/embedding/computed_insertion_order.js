/*---
description: jillclimb collection_builtin::embedding::computed_insertion_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function first(remove) {
  const map = new Map();
  const values = map.values();
  map.getOrInsertComputed(1, key => {
    map.set(key, 1);
    map.set(2, 2);
    if (remove) map.delete(key);
    return 3;
  });
  return values.next().value;
}
checkEval(first(false) === 3 && first(true) === 2, "true");


;__ce.end(undefined);
