/*---
description: jillclimb reflect_builtin::proxy::descriptor_observation_order_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let d = Object.create(new Proxy(
  {},
  {
    has(t, k) {
      if (k === "value") {
        Reflect.setPrototypeOf(d, { value: 11 });
        return true;
      }
      return false;
    },
    get() {
      throw 9;
    },
  },
));
let t = {};
checkEval(Reflect.defineProperty(t, "x", d) && t.x === 11, "true");


;__ce.end(undefined);
