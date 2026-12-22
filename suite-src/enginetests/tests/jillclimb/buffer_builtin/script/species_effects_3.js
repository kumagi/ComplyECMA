/*---
description: jillclimb buffer_builtin::script::species_effects_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new SharedArrayBuffer(1),
  t = new SharedArrayBuffer(2),
  a = new Uint8Array(t);
a[1] = 9;
new Uint8Array(b)[0] = 7;
b.constructor = {};
b.constructor[Symbol.species] = function(n) {
  if (n !== 1) throw 3;
  return t;
};
checkEval(b.slice() === t && a[0] === 7 && a[1] === 9, "true");


;__ce.end(undefined);
