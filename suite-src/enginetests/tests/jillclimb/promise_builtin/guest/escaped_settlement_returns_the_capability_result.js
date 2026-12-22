/*---
description: jillclimb promise_builtin::guest::escaped_settlement_returns_the_capability_result
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let yes, no;
const resolved = {}, rejected = {};
function C(executor) {
  executor(() => resolved, () => rejected);
}
C.resolve = () => ({
  then(a, b) {
    yes = a;
    no = b;
  },
});
Promise.any.call(C, [0]);
const a = no(1);
Promise.allSettled.call(C, [0]);
const b = yes(2);
Promise.allSettled.call(C, [0]);
const c = no(3);
checkEval(a === rejected && b === resolved && c === resolved && yes(4) === undefined, "true");


;__ce.end(undefined);
