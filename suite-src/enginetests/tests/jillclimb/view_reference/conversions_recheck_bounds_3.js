/*---
description: jillclimb view_reference::conversions_recheck_bounds_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(1);
var a = new Uint8Array(b);
var moved;
a[0] = {
  valueOf: function() {
    moved = b.transfer();
    return 9;
  },
};
checkEval(a[0] === undefined && new Uint8Array(moved)[0] === 0, "true");


;__ce.end(undefined);
