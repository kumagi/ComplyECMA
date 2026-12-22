/*---
description: jillclimb reflect_builtin::proxy::rejected_traps_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
Reflect.isExtensible(new Proxy(
  {},
  {
    isExtensible() {
      return false;
    },
  },
));

});

;__ce.end(undefined);
