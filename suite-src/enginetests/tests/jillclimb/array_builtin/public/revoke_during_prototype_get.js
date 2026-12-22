/*---
description: jillclimb array_builtin::public::revoke_during_prototype_get
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function test(proto) {
  let pair = Proxy.revocable(function() {}, {
    get(t, k) {
      if (k !== "prototype") throw 1;
      pair.revoke();
      return proto;
    },
  });
  return Reflect.construct(Array, [], pair.proxy);
}
let base = {}, a = test(base), threw = false;
try {
  test(0);
} catch (e) {
  threw = e instanceof TypeError;
}
checkEval(threw && Array.isArray(a) && Object.getPrototypeOf(a) === base, "true");


;__ce.end(undefined);
