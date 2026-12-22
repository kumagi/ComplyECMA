/*---
description: jillclimb view_reference::delete_element_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let b = new ArrayBuffer(1);
let a = new Uint8Array(b);
let k = {
  toString: function() {
    b.transfer();
    return "0";
  },
};
checkEval(delete a[k] && a[0] === undefined, "true");


;__ce.end(undefined);
