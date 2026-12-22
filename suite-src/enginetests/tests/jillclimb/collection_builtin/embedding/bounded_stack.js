/*---
description: jillclimb collection_builtin::embedding::bounded_stack
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let m = new Map();
function insert(k) {
  try {
    return k === 0 ? 0 : 1 + m.getOrInsertComputed(k - 1, insert);
  } catch (e) {
    return 999;
  }
}
checkEval(m.getOrInsertComputed(128, insert), "128");


;__ce.end(undefined);
