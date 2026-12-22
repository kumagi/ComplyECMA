/*---
description: jillclimb view_reflect::define_element_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(2, { maxByteLength: 2 });
var a = new Uint8Array(b);
var ok = Reflect.defineProperty(a, 1, {
  value: {
    valueOf: function() {
      b.resize(0);
      return 7;
    },
  },
});
b.resize(2);
checkEval(ok && a[1] === 0, "true");


;__ce.end(undefined);
