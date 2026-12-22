/*---
description: jillclimb date_builtin::embedding::revoked_constructor
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const proto = {};
function make(result) {
  const pair = Proxy.revocable(function() {}, {
    get(t, k, r) {
      if (k !== "prototype" || r !== pair.proxy) throw 1;
      pair.revoke();
      return result;
    },
  });
  return Reflect.construct(Date, [17], pair.proxy);
}
let rejected = false;
try {
  make(null);
} catch (e) {
  rejected = e instanceof TypeError;
}
const date = make(proto);
checkEval(rejected && Object.getPrototypeOf(date) === proto
  && Date.prototype.getTime.call(date) === 17, "true");


;__ce.end(undefined);
