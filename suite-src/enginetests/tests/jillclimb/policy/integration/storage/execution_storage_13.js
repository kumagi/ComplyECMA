/*---
description: jillclimb policy::integration::storage::execution_storage_13
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function* make() {
  yield 21;
  return 21;
}
let g = make();
checkEval(g.next().value + g.next().value === 42, "true");


;__ce.end(undefined);
