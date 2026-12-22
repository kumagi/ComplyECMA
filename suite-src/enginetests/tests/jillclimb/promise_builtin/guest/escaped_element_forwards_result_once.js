/*---
description: jillclimb promise_builtin::guest::escaped_element_forwards_result_once
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let saved, count = 0, rejected = 0;
function C(e) {
  e(xs => {
    count++;
    if (saved(2) !== undefined) throw 7;
    return xs[0];
  }, n => {
    rejected = n;
  });
}
C.resolve = () => ({
  then: yes => {
    saved = yes;
  },
});
C.all = Promise.all;
C.all([0]);
const answer = saved(9);
const again = saved(8);
checkEval(answer === 9 && again === undefined && count === 1 && rejected === 0, "true");


;__ce.end(undefined);
