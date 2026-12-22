/*---
description: jillclimb reflect_builtin::proxy::rejected_traps_16
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
let r = Proxy.revocable({}, {});
Reflect.get(r.proxy, {
  toString() {
    r.revoke();
    return "x";
  },
});

});

;__ce.end(undefined);
