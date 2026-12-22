/*---
description: jillclimb array_join::public::intercepted_join_method
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const r = Proxy.revocable([], {
  get(t, k) {
    if (k === "join") {
      r.revoke();
      return 0;
    }
    throw 1;
  },
});
let refused = false;
try {
  Array.prototype.toString.call(r.proxy);
} catch (e) {
  refused = e instanceof TypeError;
}
delete Object.prototype.toString;
const p = new Proxy([], {
  get(t, k, receiver) {
    if (receiver !== p) throw 2;
    return k === Symbol.toStringTag ? "Guest" : null;
  },
});
checkEval(refused && Array.prototype.toString.call(p) === "[object Guest]", "true");


;__ce.end(undefined);
