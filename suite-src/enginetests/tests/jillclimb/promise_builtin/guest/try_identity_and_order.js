/*---
description: jillclimb promise_builtin::guest::try_identity_and_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const deferred = Promise.withResolvers();
let seen = 0;
const same = Promise.try(
  (a, b, c, d, e, f) => {
    seen = a * 1e5 + b * 1e4 + c * 1e3 + d * 1e2 + e * 10 + f;
    return deferred.promise;
  },
  1,
  2,
  3,
  4,
  5,
  6,
);
checkEval(same === deferred.promise && seen === 123456, "true");


;__ce.end(undefined);
