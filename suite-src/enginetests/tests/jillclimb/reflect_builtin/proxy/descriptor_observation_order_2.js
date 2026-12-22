/*---
description: jillclimb reflect_builtin::proxy::descriptor_observation_order_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let inner = new Proxy(
  {},
  {
    isExtensible() {
      throw 3;
    },
  },
);
let outer = new Proxy(inner, { getOwnPropertyDescriptor() {} });
checkEval(Reflect.getOwnPropertyDescriptor(outer, "x") === undefined, "true");


;__ce.end(undefined);
