/*---
description: jillclimb vm_reference::block_function_setter
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let result = 0;
Object.defineProperty(globalThis, "alias", {
  set: function(f) {
    result = f();
  },
});
checkEval(true, "true");


;__ce.end(undefined);
