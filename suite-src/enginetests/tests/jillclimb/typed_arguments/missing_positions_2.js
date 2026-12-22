/*---
description: jillclimb typed_arguments::missing_positions_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(2, { maxByteLength: 8 });
var a = new Int8Array(b);
a[1] = 7;
var from = {
  valueOf: function() {
    b.resize(8);
    a[4] = 5;
    return -1;
  },
};
checkEval(a.indexOf(7, from) === 1 && a[4] === 5, "true");


;__ce.end(undefined);
