/*---
description: jillclimb view_reflect::intercepted_receiver
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var t = new Int8Array(11),
  v = {
    valueOf() {
      throw 1;
    },
  },
  dest = {},
  log = "";
var r = new Proxy(dest, {
  set() {
    throw 2;
  },
  getOwnPropertyDescriptor(obj, k) {
    log += "G" + k;
    return Reflect.getOwnPropertyDescriptor(obj, k);
  },
  defineProperty(obj, k, d) {
    log += "D" + k;
    if (!d.enumerable || !d.configurable || !d.writable) throw 3;
    return Reflect.defineProperty(obj, k, d);
  },
});
checkEval(Reflect.set(t, 10, v, r) && log === "G10D10" && dest[10] === v && t[10] === 0, "true");


;__ce.end(undefined);
