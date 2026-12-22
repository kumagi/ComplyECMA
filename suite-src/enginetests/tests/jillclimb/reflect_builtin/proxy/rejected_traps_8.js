/*---
description: jillclimb reflect_builtin::proxy::rejected_traps_8
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
Reflect.deleteProperty(
  new Proxy(
    {},
    {
      deleteProperty(t, k) {
        Reflect.defineProperty(t, k, {});
        return true;
      },
    },
  ),
  "x",
);

});

;__ce.end(undefined);
