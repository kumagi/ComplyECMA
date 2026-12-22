/*---
description: jillclimb array_splice::aliased_result
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const a = [1, 2, 3, 4];
a.constructor = {};
a.constructor[Symbol.species] = function(n) {
  if (n !== 2) throw 1;
  return a;
};
const b = a.splice(1, 2, 9);
checkEval(a === b && a.length === 3 && a[0] === 2 && a[1] === 9 && !(2 in a), "true");


;__ce.end(undefined);
