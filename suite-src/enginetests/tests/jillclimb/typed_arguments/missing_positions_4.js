/*---
description: jillclimb typed_arguments::missing_positions_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Float32Array([1.5, 2.25]);
checkEval(a.at({
  valueOf: function() {
    a[1] = 9;
    return -1;
  },
}) === 9 && a.at({
  valueOf: function() {
    a.buffer.transfer();
    return 0;
  },
}) === undefined, "true");


;__ce.end(undefined);
