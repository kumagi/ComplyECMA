/*---
description: jillclimb typed_transform::failed_callbacks_or_construction_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Int16Array(2), o = {}, calls = 0;
a.constructor = o;
o[Symbol.species] = function(n) {
  return new Float64Array(1);
};
try {
  a.map(function() {
    throw 7;
  });
} catch (e) {
  if (e instanceof TypeError) calls++;
}
o[Symbol.species] = BigInt64Array;
try {
  a.filter(function() {
    calls++;
    return false;
  });
} catch (e) {
  if (e instanceof TypeError) calls++;
}
checkEval(calls === 4, "true");


;__ce.end(undefined);
