/*---
description: jillclimb view_reflect::trapped_alias_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(1, { maxByteLength: 2 }),
  a = new Uint8Array(b),
  obj = {};
var r = new Proxy(obj, {
  getOwnPropertyDescriptor() {
    b.resize(0);
    return undefined;
  },
});
checkEval(Reflect.set(a, 0, 9, r) && obj[0] === 9 && a[0] === undefined, "true");


;__ce.end(undefined);
