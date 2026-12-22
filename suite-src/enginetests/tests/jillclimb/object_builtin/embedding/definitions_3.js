/*---
description: jillclimb object_builtin::embedding::definitions_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let target = {}, caught = false;
Object.defineProperty(target, "fixed", { value: 1 });
try {
  Object.defineProperties(target, {
    first: { value: 2 },
    fixed: { value: 3 },
    later: { value: 4 },
  });
} catch (e) {
  caught = e.name === "TypeError";
}
checkEval(caught && target.first === 2 && target.fixed === 1
  && !Object.hasOwn(target, "later"), "true");


;__ce.end(undefined);
