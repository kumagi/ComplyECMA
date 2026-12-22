/*---
description: jillclimb typed_slice::current_bounds
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(4, { maxByteLength: 8 }), a = new Uint8Array(b);
a[1] = 5;
var o = {};
a.constructor = o;
o[Symbol.species] = function(n) {
  if (n !== 3) throw n;
  b.resize(2);
  return new Int8Array([2, 7, 8]);
};
var r = a.slice(1);
checkEval(r[0] === 5 && r[1] === 7 && r[2] === 8, "true");


;__ce.end(undefined);
