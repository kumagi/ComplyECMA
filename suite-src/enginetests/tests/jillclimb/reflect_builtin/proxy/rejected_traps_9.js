/*---
description: jillclimb reflect_builtin::proxy::rejected_traps_9
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
Reflect.getOwnPropertyDescriptor(
  new Proxy(
    {},
    {
      getOwnPropertyDescriptor() {
        return {};
      },
    },
  ),
  "x",
);

});

;__ce.end(undefined);
