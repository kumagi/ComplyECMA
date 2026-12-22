/*---
description: jillclimb reflect_builtin::proxy::receivers_and_forwarding_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let r = Proxy.revocable(
  {},
  {
    get get() {
      r.revoke();
      return function(t, k, recv) {
        return recv === r.proxy;
      };
    },
  },
);
checkEval(Reflect.get(r.proxy, "x"), "true");


;__ce.end(undefined);
