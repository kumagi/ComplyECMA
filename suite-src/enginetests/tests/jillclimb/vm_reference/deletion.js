/*---
description: jillclimb vm_reference::deletion
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let o = {
  get x() {
    throw 1;
  },
};
let n = 0;
let key = {
  toString: function() {
    ++n;
    return "x";
  },
};
checkEval(delete o[key] && n === 1 && o.x === undefined, "true");


;__ce.end(undefined);
