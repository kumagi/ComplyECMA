/*---
description: jillclimb reflect_builtin::proxy::rejected_traps_10
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
Reflect.getOwnPropertyDescriptor(
  new Proxy([], {
    getOwnPropertyDescriptor() {
      return { value: 0 };
    },
  }),
  "length",
);

});

;__ce.end(undefined);
