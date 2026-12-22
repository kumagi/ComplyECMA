/*---
description: jillclimb vm_forward::nested_call
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(x) {
  "use strict";
  return this + x;
}
checkEval(Function.prototype.call.apply(f, [7, 5]), "12");


;__ce.end(undefined);
