/*---
description: jillclimb typed_slice::subarray_arguments_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array(2), b = a.buffer, o = {};
a.constructor = o;
o[Symbol.species] = function(buffer, offset, n) {
  if (buffer !== b || offset !== 1 || n !== 1) throw n;
  return new Uint8Array(0);
};
checkEval(a.subarray({
  valueOf: function() {
    b.transfer();
    return 1;
  },
}).length === 0, "true");


;__ce.end(undefined);
