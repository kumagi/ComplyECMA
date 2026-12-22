/*---
description: jillclimb reflect_builtin::proxy::rejected_traps_14
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
Reflect.ownKeys(new Proxy(
  {},
  {
    ownKeys() {
      return [1];
    },
  },
));

});

;__ce.end(undefined);
