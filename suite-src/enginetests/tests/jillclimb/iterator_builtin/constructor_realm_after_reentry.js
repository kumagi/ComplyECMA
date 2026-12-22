/*---
description: jillclimb iterator_builtin::constructor_realm_after_reentry
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const original = Iterator, proto = {}, marker = {};
let calls = 0, caught = 0;
Reflect.get = () => {
  throw 3;
};
function target(mode) {
  const pair = Proxy.revocable(function() {}, {
    get(t, k, receiver) {
      if (receiver !== pair.proxy || k !== "prototype") throw 4;
      calls++;
      pair.revoke();
      if (mode === 0) return proto;
      if (mode === 1) return null;
      throw marker;
    },
  });
  return pair.proxy;
}
const a = Reflect.construct(original, [], target(0));
try {
  Reflect.construct(original, [], target(1));
} catch (e) {
  if (e instanceof TypeError) caught++;
}
try {
  Reflect.construct(original, [], target(2));
} catch (e) {
  if (e === marker) caught++;
}
checkEval(calls === 3 && caught === 2 && Object.getPrototypeOf(a) === proto, "true");


;__ce.end(undefined);
