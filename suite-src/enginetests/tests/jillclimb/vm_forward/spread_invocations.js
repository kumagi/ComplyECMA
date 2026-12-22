/*---
description: jillclimb vm_forward::spread_invocations
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function pair(a, b) {
  return [a, b];
}
function C(a, b, c, d) {
  if (new.target !== C) throw 1;
  this.sum = a + b * 10 + c * 100 + d * 1000;
}
checkEval(new C(1, ...pair(...[2], 3), ...[], 4).sum, "4321");


;__ce.end(undefined);
