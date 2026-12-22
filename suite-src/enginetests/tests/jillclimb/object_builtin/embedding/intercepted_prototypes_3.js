/*---
description: jillclimb object_builtin::embedding::intercepted_prototypes_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let pair = Proxy.revocable([], {
  get(t, key) {
    if (key !== Symbol.toStringTag) throw 0;
    pair.revoke();
  },
});
let tag = Object.prototype.toString.call(pair.proxy), err;
try {
  Object.prototype.toString.call(pair.proxy);
} catch (e) {
  err = e;
}
checkEval(tag === "[object Array]" && err instanceof TypeError, "true");


;__ce.end(undefined);
