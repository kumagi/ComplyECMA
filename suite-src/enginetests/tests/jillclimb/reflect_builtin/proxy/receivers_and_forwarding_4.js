/*---
description: jillclimb reflect_builtin::proxy::receivers_and_forwarding_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let r = new Proxy(
    {},
    {
      getOwnPropertyDescriptor() {
        throw 1;
      },
    },
  ),
  n = 0;
checkEval(Reflect.set(
  {
    set x(v) {
      if (this === r) n = v;
    },
  },
  "x",
  3,
  r,
) && n === 3, "true");


;__ce.end(undefined);
