/*---
description: jillclimb typed_slice::overlap_and_nan_bits_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array([8, 7, 6, 5]), o = {};
a.constructor = o;
o[Symbol.species] = function(n) {
  return new Uint16Array(a.buffer, 0, n);
};
var r = a.slice(0, 2);
checkEval(r[0] === 8 && r[1] === 0, "true");


;__ce.end(undefined);
