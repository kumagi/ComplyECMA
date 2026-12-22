/*---
description: jillclimb reflect_builtin::proxy::rejected_traps_12
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
let p = new Proxy(
  {},
  {
    defineProperty(t, k, d) {
      d.configurable = true;
      return true;
    },
  },
);
Reflect.defineProperty(p, "x", { configurable: false });

});

;__ce.end(undefined);
