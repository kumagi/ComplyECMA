/*---
description: jillclimb vm_forward::nested_call_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() {
  "use strict";
  return this;
}
checkEval(f.apply(-0, null), "0");


;__ce.end(undefined);
