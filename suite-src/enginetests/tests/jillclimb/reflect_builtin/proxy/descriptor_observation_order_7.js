/*---
description: jillclimb reflect_builtin::proxy::descriptor_observation_order_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let p = new Proxy(
  {},
  {
    defineProperty(t, k, d) {
      let keys = Reflect.ownKeys(d);
      return Reflect.getPrototypeOf(d) === Object.prototype && keys.length === 4
        && keys[0] === "get" && keys[1] === "set"
        && keys[2] === "enumerable" && keys[3] === "configurable";
    },
  },
);
checkEval(Reflect.defineProperty(p, "x", {
  configurable: true,
  enumerable: true,
  get() {},
  set(v) {},
}), "true");


;__ce.end(undefined);
