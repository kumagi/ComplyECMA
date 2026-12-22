/*---
description: jillclimb vm_forward::spread_invocations_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(x) {
  "use strict";
  return this === x;
}
const receiver = {};
checkEval(f.call(...[receiver], ...[receiver]), "true");


;__ce.end(undefined);
