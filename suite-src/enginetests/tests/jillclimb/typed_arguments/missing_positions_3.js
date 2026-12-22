/*---
description: jillclimb typed_arguments::missing_positions_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new BigInt64Array([1n, 2n]);
var i = {
  valueOf: function() {
    a.buffer.transfer();
    return 1;
  },
};
checkEval(a.lastIndexOf(undefined, i) === -1, "true");


;__ce.end(undefined);
