/*---
description: jillclimb vm_dynamic::eval_spread_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() {
  "use strict";
  eval(...["var q=7"]);
  return typeof q === "undefined";
}
checkEval(f(), "true");


;__ce.end(undefined);
