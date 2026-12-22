/*---
description: jillclimb vm_forward::deep_apply
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(n) {
  if (n === 0) return 0;
  return 1 + f.apply(null, [n - 1]);
}
checkEval(f(512), "512");


;__ce.end(undefined);
