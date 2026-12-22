/*---
description: jillclimb reflect_builtin::proxy::receivers_and_forwarding_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "",
  r = new Proxy(
    {},
    {
      getOwnPropertyDescriptor(t, k) {
        log += "own";
      },
      defineProperty(t, k, d) {
        log += "def";
        return d.value === 17 && d.enumerable && d.writable && d.configurable;
      },
    },
  );
checkEval(Reflect.set({}, "x", 17, r) && log === "owndef", "true");


;__ce.end(undefined);
