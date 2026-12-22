/*---
description: jillclimb typed_sort::script::nested_comparisons
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function nested(n) {
  var a = new Uint16Array([2, 1]);
  a.sort(function(x, y) {
    return {
      valueOf: function() {
        return n > 0 ? (x - y) * nested(n - 1) : x - y;
      },
    };
  });
  return a.at(0);
}
checkEval(nested(32) === 1, "true");


;__ce.end(undefined);
