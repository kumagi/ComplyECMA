/*---
description: jillclimb typed_arguments::missing_positions
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(3, { maxByteLength: 4 });
var a = new Uint8Array(b);
var from = {
  valueOf: function() {
    b.resize(1);
    return 0;
  },
};
var present = a.includes(undefined, from);
b.resize(3);
checkEval(present && a.indexOf(undefined, from) === -1, "true");


;__ce.end(undefined);
