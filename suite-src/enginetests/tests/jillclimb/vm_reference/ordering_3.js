/*---
description: jillclimb vm_reference::ordering_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
let k = {
  toString: function() {
    n = 1;
    return "p";
  },
};
let obj = { [k]: n };
checkEval(obj.p === 1, "true");


;__ce.end(undefined);
