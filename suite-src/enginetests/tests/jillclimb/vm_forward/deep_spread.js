/*---
description: jillclimb vm_forward::deep_spread
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const a = [];
function f(n) {
  return n ? 1 + f(n - 1, ...a) : 0;
}
checkEval(f(320), "320");


;__ce.end(undefined);
