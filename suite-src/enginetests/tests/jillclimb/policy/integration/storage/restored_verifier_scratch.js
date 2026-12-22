/*---
description: jillclimb policy::integration::storage::restored_verifier_scratch
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function* g() {
  {
    let x = 41;
    yield /x/g.test("x");
    return ++x;
  }
}
var it = g();
checkEval(it.next().value, "true");


;__ce.end(undefined);
