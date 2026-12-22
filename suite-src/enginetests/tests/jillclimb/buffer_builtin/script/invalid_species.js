/*---
description: jillclimb buffer_builtin::script::invalid_species
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(2), d = new ArrayBuffer(2);
d.transfer();
var caught = 0, c = {};
b.constructor = c;
function reject(x) {
  c[Symbol.species] = x;
  try {
    b.slice();
  } catch (e) {
    if (e instanceof TypeError) caught++;
  }
}
reject(function() {
  return b;
});
reject(function() {
  return d;
});
reject(function() {
  return new ArrayBuffer(1);
});
reject(function() {
  return new SharedArrayBuffer(2);
});
reject(function() {
  return {};
});
reject(() => {
  throw 7;
});
reject(8);
reject(function() {
  b.transfer();
  return new ArrayBuffer(2);
});
checkEval(caught === 8, "true");


;__ce.end(undefined);
