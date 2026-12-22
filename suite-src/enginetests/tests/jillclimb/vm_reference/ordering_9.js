/*---
description: jillclimb vm_reference::ordering_9
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
let a = [];
let v = {
  valueOf: function() {
    return ++n === 1 ? 4294967298 : 2;
  },
};
let result = (a.length = v);
checkEval(result === v && n === 2 && a.length === 2, "true");


;__ce.end(undefined);
