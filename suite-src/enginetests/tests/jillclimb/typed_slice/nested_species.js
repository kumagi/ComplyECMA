/*---
description: jillclimb typed_slice::nested_species
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Int8Array([7]), o = {}, n = 140;
a.constructor = o;
o[Symbol.species] = function(k) {
  if (!n) return new Int8Array(k);
  n--;
  return a.slice();
};
var b = a.slice();
checkEval(n === 0 && b !== a && b[0] === 7, "true");


;__ce.end(undefined);
