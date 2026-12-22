/*---
description: jillclimb reflect_builtin::proxy::rejected_traps_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
Reflect.preventExtensions(new Proxy(
  {},
  {
    preventExtensions() {
      return 1;
    },
  },
));

});

;__ce.end(undefined);
