/*---
description: jillclimb view_reference::conversions_recheck_bounds
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(1, { maxByteLength: 2 });
var a = new Uint8Array(b);
var v = {
  valueOf: function() {
    b.resize(2);
    return 7;
  },
};
checkEval((a[1] = v) === v && a[1] === 7, "true");


;__ce.end(undefined);
