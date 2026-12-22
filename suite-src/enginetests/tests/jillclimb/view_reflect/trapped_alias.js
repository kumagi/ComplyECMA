/*---
description: jillclimb view_reflect::trapped_alias
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array([3]), count = 0;
var r = new Proxy(a, {});
var v = {
  valueOf() {
    count++;
    return 258;
  },
};
Reflect.getOwnPropertyDescriptor = Reflect.defineProperty = function() {
  throw 8;
};
checkEval(Reflect.set(a, 0, v, r) && count === 1 && a[0] === 2, "true");


;__ce.end(undefined);
