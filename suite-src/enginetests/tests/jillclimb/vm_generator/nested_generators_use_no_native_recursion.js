/*---
description: jillclimb vm_generator::nested_generators_use_no_native_recursion
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function* f(n) {
  return n ? 1 + f(n - 1).next().value : 0;
}
checkEval(f(256).next().value, "256");


;__ce.end(undefined);
