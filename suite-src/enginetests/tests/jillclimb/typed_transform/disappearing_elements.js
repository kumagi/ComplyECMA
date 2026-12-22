/*---
description: jillclimb typed_transform::disappearing_elements
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(3, { maxByteLength: 4 }),
  a = new Uint8Array(b),
  log = "";
a[0] = 9;
var r = a.map(function(x, i) {
  log += x;
  if (i === 0) b.resize(1);
  if (i === 1) {
    b.resize(4);
    a[2] = 7;
  }
  return x;
});
checkEval(r.length === 3 && r[0] === 9 && r[1] === 0 && r[2] === 7
  && log === "9undefined7", "true");


;__ce.end(undefined);
