/*---
description: jillclimb vm_dynamic::eval_spread_9
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let failed = false;
try {
  eval("return", ...null);
} catch (e) {
  failed = e instanceof TypeError;
}
checkEval(failed, "true");


;__ce.end(undefined);
