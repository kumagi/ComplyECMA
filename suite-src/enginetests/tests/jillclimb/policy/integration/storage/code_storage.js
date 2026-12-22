/*---
description: jillclimb policy::integration::storage::code_storage
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function test(v) {
  while (v > 1) {
    let next = v - 1;
    v = next;
  }
  return /a+/.test("a") && v === 1;
}
checkEval(test(3), "true");


;__ce.end(undefined);
