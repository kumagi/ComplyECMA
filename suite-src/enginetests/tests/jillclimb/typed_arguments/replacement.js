/*---
description: jillclimb typed_arguments::replacement
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(2, { maxByteLength: 3 });
var a = new Uint8Array(b);
var order = "";
var i = {
  valueOf: function() {
    order += "i";
    b.resize(3);
    return -1;
  },
};
var v = {
  valueOf: function() {
    order += "v";
    a[0] = 1;
    return 7;
  },
};
var r = a.with(i, v);
checkEval(order === "iv" && r.length === 2 && r[0] === 1 && r[1] === 7 && a[1] === 0, "true");


;__ce.end(undefined);
