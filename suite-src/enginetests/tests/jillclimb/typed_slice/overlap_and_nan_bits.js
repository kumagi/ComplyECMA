/*---
description: jillclimb typed_slice::overlap_and_nan_bits
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint16Array([11, 22, 33, 44]), o = {};
a.constructor = o;
o[Symbol.species] = function(n) {
  return new Uint16Array(a.buffer, 2, n);
};
var r = a.slice(0, 3);
checkEval(a[1] === 11 && r[1] === 11 && a[3] === 11, "true");


;__ce.end(undefined);
