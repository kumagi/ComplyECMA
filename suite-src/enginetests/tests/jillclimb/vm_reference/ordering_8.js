/*---
description: jillclimb vm_reference::ordering_8
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let obj = Object.create({
  get 23() {
    return this;
  },
});
checkEval(obj[23] === obj && obj[23n] === obj, "true");


;__ce.end(undefined);
