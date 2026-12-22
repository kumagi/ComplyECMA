/*---
description: jillclimb reflect_builtin::proxy::rejected_traps_11
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
Reflect.defineProperty(
  new Proxy([], {
    defineProperty() {
      return true;
    },
  }),
  "length",
  { writable: false },
);

});

;__ce.end(undefined);
