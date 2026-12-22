/*---
description: jillclimb object_builtin::embedding::intercepted_integrity_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let t = {
    get x() {
      throw 1;
    },
  },
  p = new Proxy(t, {});
Object.defineProperty(Object.prototype, "writable", {
  configurable: true,
  get() {
    throw 2;
  },
});
let frozen = Object.freeze(p) === p && Object.isFrozen(t);
checkEval(Reflect.deleteProperty(Object.prototype, "writable") && frozen, "true");


;__ce.end(undefined);
