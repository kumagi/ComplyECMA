/*---
description: jillclimb view_reference::conversions_recheck_bounds_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(2, { maxByteLength: 2 });
var a = new Uint8Array(b);
var k = {
  toString: function() {
    b.resize(1);
    return "1";
  },
};
a[k] = 11;
b.resize(2);
checkEval(a[1] === 0, "true");


;__ce.end(undefined);
