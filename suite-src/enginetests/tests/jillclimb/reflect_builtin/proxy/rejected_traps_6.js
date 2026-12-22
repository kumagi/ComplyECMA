/*---
description: jillclimb reflect_builtin::proxy::rejected_traps_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
Reflect.set(
  new Proxy(
    {},
    {
      set(t, k) {
        Reflect.defineProperty(t, k, { value: 0 });
        return true;
      },
    },
  ),
  "x",
  -0,
);

});

;__ce.end(undefined);
