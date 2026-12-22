/*---
description: jillclimb buffer_builtin::script::invalid_species_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new SharedArrayBuffer(0), n = 0;
b.constructor = {};
b.constructor[Symbol.species] = function() {
  return b;
};
try {
  b.slice();
} catch (e) {
  if (e instanceof TypeError) n++;
}
b.constructor[Symbol.species] = ArrayBuffer;
try {
  b.slice();
} catch (e) {
  if (e instanceof TypeError) n++;
}
checkEval(n === 2, "true");


;__ce.end(undefined);
