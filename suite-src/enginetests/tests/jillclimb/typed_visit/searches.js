/*---
description: jillclimb typed_visit::searches
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array([1, 2, 3, 2]);
var two = function(x) {
  return x === 2;
};
checkEval(a.findIndex(two) === 1 && a.findLastIndex(two) === 3 && a.findLast(two) === 2
  && a.find(function(x, i) {
    a[i] = 9;
    return true;
  }) === 1 && a[0] === 9, "true");


;__ce.end(undefined);
