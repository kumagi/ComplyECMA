/*---
description: jillclimb vm_dynamic::nested_evaluation
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(n) {
  if (n === 0) return 0;
  return eval("f(n-1)") + 1;
}
checkEval(f(600), "600");


;__ce.end(undefined);
