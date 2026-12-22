/*---
description: jillclimb proxy_call::revoked_construct_trap_still_requires_object
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function C() {}
function D() {}
let traps = 0;
const handler = {
  get construct() {
    pair.revoke();
    return new Proxy(C, {
      apply(f, receiver, args) {
        if (
          receiver !== handler || args[0] !== C
          || args[1][0] !== 42 || args[2] !== D
        ) throw 1;
        traps++;
        return 17;
      },
    });
  },
};
const pair = Proxy.revocable(C, handler);
let rejected = false;
try {
  Reflect.construct(pair.proxy, [42], D);
} catch (e) {
  rejected = e instanceof TypeError;
}
checkEval(rejected && traps === 1, "true");


;__ce.end(undefined);
