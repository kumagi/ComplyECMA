/*---
description: jillclimb reflect_builtin::proxy::rejected_traps_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
let t = {};
Reflect.preventExtensions(t);
Reflect.setPrototypeOf(
  new Proxy(t, {
    setPrototypeOf() {
      return true;
    },
  }),
  null,
);

});

;__ce.end(undefined);
