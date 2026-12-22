/*---
description: jillclimb reflect_builtin::proxy::rejected_traps
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
Reflect.getPrototypeOf(new Proxy(
  {},
  {
    getPrototypeOf() {
      return 1;
    },
  },
));

});

;__ce.end(undefined);
