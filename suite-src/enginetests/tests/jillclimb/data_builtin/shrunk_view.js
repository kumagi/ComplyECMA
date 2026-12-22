/*---
description: jillclimb data_builtin::shrunk_view
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(5, { maxByteLength: 8 }),
  fixed = new DataView(b, 1, 4),
  t = new DataView(b, 1);
var n = 0,
  v = {
    valueOf: function() {
      b.resize(3);
      return 123;
    },
  };
t.setUint8(0, 5);
try {
  fixed.setUint16(0, v);
} catch (e) {
  if (e instanceof TypeError) n++;
}
try {
  t.setUint16(1, v);
} catch (e) {
  if (e instanceof RangeError) n++;
}
checkEval(n === 2 && t.getUint8(0) === 5 && t.getUint8(1) === 0 && fixed.byteOffset === 0, "true");


;__ce.end(undefined);
