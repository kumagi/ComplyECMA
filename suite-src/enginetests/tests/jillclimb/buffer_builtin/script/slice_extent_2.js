/*---
description: jillclimb buffer_builtin::script::slice_extent_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(6, { maxByteLength: 9 });
var t = b.slice(4, {
  valueOf: function() {
    b.resize(1);
    return 6;
  },
});
checkEval(t.byteLength === 2 && new Uint8Array(t)[0] === 0, "true");


;__ce.end(undefined);
