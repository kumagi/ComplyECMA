/*---
description: jillclimb reflect_builtin::proxy::descriptor_observation_order_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "",
  t = {},
  d = new Proxy(
    {},
    {
      has(t, k) {
        log += k + " ";
        return k === "value";
      },
      get(t, k) {
        log += "read ";
        return 42;
      },
    },
  );
checkEval(Reflect.defineProperty(t, "x", d) && t.x === 42
  && log === "enumerable configurable value read writable get set ", "true");


;__ce.end(undefined);
