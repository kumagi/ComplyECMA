/*---
description: jillclimb object_builtin::embedding::definitions_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let target = {}, reason = {}, caught;
try {
  Object.defineProperties(target, {
    first: { value: 1 },
    get bad() {
      throw reason;
    },
  });
} catch (e) {
  caught = e;
}
checkEval(caught === reason && !Object.hasOwn(target, "first"), "true");


;__ce.end(undefined);
