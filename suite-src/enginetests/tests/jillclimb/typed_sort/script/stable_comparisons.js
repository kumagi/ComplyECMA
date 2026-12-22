/*---
description: jillclimb typed_sort::script::stable_comparisons
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Int8Array([21, 12, 22, 11]), coerce = 0, calls = 0;
var b = a.toSorted(function(x, y) {
  calls++;
  a.fill(9);
  return {
    valueOf: function() {
      coerce++;
      return x % 10 === y % 10 ? NaN : (x % 10) - (y % 10);
    },
  };
});
checkEval(coerce === calls && calls > 0 && a.at(0) === 9 && b.at(0) === 21
  && b.at(1) === 11 && b.at(2) === 12 && b.at(3) === 22, "true");


;__ce.end(undefined);
