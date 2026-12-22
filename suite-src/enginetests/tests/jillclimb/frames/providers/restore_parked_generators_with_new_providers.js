/*---
description: jillclimb frames::providers::restore_parked_generators_with_new_providers
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let obj = { n: 0 };
function* g(x) {
  let digit = yield x;
  x.n = x.n * 10 + digit;
  return x;
}
let a = g(obj), b = g(obj);
checkEval(a.next().value === obj && b.next().value === obj, "true");


;__ce.end(undefined);
