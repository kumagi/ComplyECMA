/*---
description: jillclimb reflect_builtin::proxy::descriptor_observation_order_8
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let r = Proxy.revocable({}, {}), log = "";
r.revoke();
try {
  Reflect.defineProperty(
    r.proxy,
    {
      toString() {
        log += "k";
        return "x";
      },
    },
    {
      get value() {
        log += "d";
      },
    },
  );
} catch (e) {
  log += e.name;
}
checkEval(log === "kdTypeError", "true");


;__ce.end(undefined);
