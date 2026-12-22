/*---
description: jillclimb buffer_builtin::script::slice_extent
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(6, { maxByteLength: 9 }), a = new Uint8Array(b);
a[2] = 17;
var t = b.slice({
  valueOf: function() {
    b.resize(3);
    return -4;
  },
}, -1);
checkEval(t.byteLength === 3 && !t.resizable && new Uint8Array(t)[0] === 17
  && new Uint8Array(t)[1] === 0
  && b.slice(0, { valueOf: () => undefined }).byteLength === 0, "true");


;__ce.end(undefined);
