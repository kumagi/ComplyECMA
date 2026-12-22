/*---
description: jillclimb typed_slice::subarray_arguments_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(8, { maxByteLength: 10 }),
  a = new Int16Array(b, 4, 2),
  o = {};
a.constructor = o;
b.resize(2);
o[Symbol.species] = function(buffer, offset, n) {
  if (buffer !== b || offset !== 4 || n !== 0) throw 1;
  return new Uint8Array(1);
};
checkEval(a.subarray(-1).length === 1, "true");


;__ce.end(undefined);
