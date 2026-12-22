/*---
description: jillclimb reflect_builtin::proxy::rejected_traps_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
let t = { x: 2 };
Reflect.preventExtensions(t);
Reflect.has(
  new Proxy(t, {
    has() {
      return 0;
    },
  }),
  "x",
);

});

;__ce.end(undefined);
