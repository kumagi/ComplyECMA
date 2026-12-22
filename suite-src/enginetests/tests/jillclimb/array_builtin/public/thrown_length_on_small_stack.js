/*---
description: jillclimb array_builtin::public::thrown_length_on_small_stack
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let caught;
let receiver = {
  get length() {
    throw 4;
  },
};
try {
  Array.prototype.unshift.call(receiver, 4);
} catch (reason) {
  caught = reason;
}
checkEval(caught === 4, "true");


;__ce.end(undefined);
