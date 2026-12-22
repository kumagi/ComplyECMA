/*---
description: jillclimb view_reference::bounded_stack
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array(1);
var n = 350;
var v = {
  valueOf: function() {
    if (n > 0) {
      n = n - 1;
      a[0] = v;
    }
    return 17;
  },
};
a[0] = v;
checkEval(a[0] === 17 && n === 0, "true");


;__ce.end(undefined);
