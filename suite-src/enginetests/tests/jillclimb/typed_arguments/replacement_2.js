/*---
description: jillclimb typed_arguments::replacement_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(1, { maxByteLength: 2 });
var a = new Uint8Array(b);
var r = a.with(1, {
  valueOf: function() {
    b.resize(2);
    return 9;
  },
});
checkEval(r.length === 1 && r[0] === 0 && a[1] === 0, "true");


;__ce.end(undefined);
