/*---
description: jillclimb typed_arguments::replacement_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(16, { maxByteLength: 16 });
var a = new Float64Array(b);
var r = a.with(0, {
  valueOf: function() {
    b.resize(8);
    return 1;
  },
});
checkEval(r.length === 2 && r[0] === 1 && Number.isNaN(r[1]), "true");


;__ce.end(undefined);
