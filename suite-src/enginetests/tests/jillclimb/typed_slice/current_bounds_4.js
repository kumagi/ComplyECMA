/*---
description: jillclimb typed_slice::current_bounds_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(4, { maxByteLength: 8 }), a = new Uint8Array(b);
a[1] = 7;
var r = a.slice({
  valueOf: function() {
    b.resize(2);
    return 1;
  },
});
checkEval(r.length === 3 && r[0] === 7 && r[2] === 0, "true");


;__ce.end(undefined);
