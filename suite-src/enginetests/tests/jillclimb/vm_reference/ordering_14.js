/*---
description: jillclimb vm_reference::ordering_14
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let v = 0;
Object.defineProperty(globalThis, "tmp", {
  get: function() {
    return v;
  },
  set: function(n) {
    v = this === globalThis ? n : -1;
  },
});
tmp = 7;
checkEval(typeof tmp === "number" && tmp === 7, "true");


;__ce.end(undefined);
