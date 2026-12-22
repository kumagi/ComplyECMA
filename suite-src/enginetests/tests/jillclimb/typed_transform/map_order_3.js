/*---
description: jillclimb typed_transform::map_order_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new BigUint64Array([2n]);
checkEval(b.map(function(v) {
  return {
    valueOf() {
      return -v;
    },
  };
})[0] === 18446744073709551614n, "true");


;__ce.end(undefined);
