/*---
description: jillclimb reflect_builtin::proxy::receivers_and_forwarding_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "",
  handler = new Proxy(
    {},
    {
      get(t, k) {
        log += k;
        return function() {
          return 7;
        };
      },
    },
  );
checkEval(Reflect.get(new Proxy({}, handler), "x") === 7 && log === "get", "true");


;__ce.end(undefined);
