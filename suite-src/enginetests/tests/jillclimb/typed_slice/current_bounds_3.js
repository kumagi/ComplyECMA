/*---
description: jillclimb typed_slice::current_bounds_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array(2), o = {};
a.constructor = o;
o[Symbol.species] = function(n) {
  a.buffer.transfer();
  return new Int8Array(n);
};
checkEval(a.slice(2).length === 0, "true");


;__ce.end(undefined);
