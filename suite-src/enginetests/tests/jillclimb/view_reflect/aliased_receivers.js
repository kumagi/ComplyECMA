/*---
description: jillclimb view_reflect::aliased_receivers
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(2, { maxByteLength: 4 }),
  a = new Uint8Array(b),
  t = new Int16Array(b),
  count = 0;
var v = {
  valueOf: function() {
    count++;
    b.resize(1);
    return 9;
  },
};
var ok = Reflect.set(a, "0", v, t);
b.resize(2);
checkEval(ok && a[0] === 0 && count === 1 && !Reflect.set(a, 1, v, t) && count === 1, "true");


;__ce.end(undefined);
