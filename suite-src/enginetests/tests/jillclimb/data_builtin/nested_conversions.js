/*---
description: jillclimb data_builtin::nested_conversions
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var d = new DataView(new ArrayBuffer(4));
function f(n) {
  d.setUint32(0, {
    valueOf: function() {
      return n ? f(n - 1) + 1 : 0;
    },
  });
  return d.getUint32(0);
}
checkEval(f(40) === 40, "true");


;__ce.end(undefined);
