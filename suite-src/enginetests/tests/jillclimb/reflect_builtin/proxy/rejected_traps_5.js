/*---
description: jillclimb reflect_builtin::proxy::rejected_traps_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
Reflect.get(
  new Proxy(
    {},
    {
      get(t, k) {
        Reflect.defineProperty(t, k, { value: 1 });
        return 2;
      },
    },
  ),
  "x",
);

});

;__ce.end(undefined);
