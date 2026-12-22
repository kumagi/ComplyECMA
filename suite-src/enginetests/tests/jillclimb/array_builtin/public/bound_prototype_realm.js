/*---
description: jillclimb array_builtin::public::bound_prototype_realm
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let base = {}, calls = 0;
function make(proto, len) {
  const pair = Proxy.revocable(function() {}, {});
  const target = pair.proxy.bind(null);
  Object.defineProperty(target, "prototype", {
    get() {
      if (this !== target) throw 1;
      calls++;
      pair.revoke();
      return proto;
    },
  });
  return Reflect.construct(Array, [len], target);
}
let a = make(base, -0), type = false, range = false;
try {
  make(17, -1);
} catch (e) {
  type = e instanceof TypeError;
}
try {
  make(base, -1);
} catch (e) {
  range = e instanceof RangeError;
}
checkEval(type && range && calls === 3 && a.length === 0
  && Object.getPrototypeOf(a) === base, "true");


;__ce.end(undefined);
