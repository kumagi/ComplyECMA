/*---
description: jillclimb array_from::public::typed_destination
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var target = new Uint8Array(1), err = false;
function C() {
  return target;
}
try {
  Array.of.call(C, 298);
} catch (e) {
  err = e instanceof TypeError;
}
checkEval(err && target[0] === 42, "true");


;__ce.end(undefined);
