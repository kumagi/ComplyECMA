/*---
description: jillclimb data_builtin::numeric_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(1, { maxByteLength: 3 }),
  d = new DataView(b),
  order = "";
var i = {
  valueOf: function() {
    order += "i";
    return 1;
  },
};
var v = {
  valueOf: function() {
    order += "v";
    b.resize(3);
    d.setInt8(0, -1);
    return 0x1234;
  },
};
var endian = {
  valueOf: function() {
    throw 9;
  },
};
d.setUint16(i, v, endian);
checkEval(d.getInt8(0) === -1 && d.getUint16(i) === 0x3412 && order === "ivi", "true");


;__ce.end(undefined);
