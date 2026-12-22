/*---
description: jillclimb vm_reference::deletion_8
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let o = {};
let k = {
  toString: function() {
    Object.defineProperty(o, "x", { value: 2 });
    return "x";
  },
};
checkEval(!(delete o[k]) && o.x === 2, "true");


;__ce.end(undefined);
