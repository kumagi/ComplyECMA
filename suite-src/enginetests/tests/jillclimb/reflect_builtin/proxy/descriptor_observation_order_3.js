/*---
description: jillclimb reflect_builtin::proxy::descriptor_observation_order_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let t = {},
  p = new Proxy(t, {
    getOwnPropertyDescriptor() {
      return {
        configurable: true,
        get value() {
          Reflect.preventExtensions(t);
          return 42;
        },
      };
    },
  });
checkEval(Reflect.getOwnPropertyDescriptor(p, "x").value === 42
  && !Reflect.isExtensible(t), "true");


;__ce.end(undefined);
