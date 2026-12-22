/*---
description: jillclimb vm_dynamic::eval_bindings_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() {
  "use strict";
  eval("var x=4");
  return typeof x === "undefined";
}
checkEval(f(), "true");


;__ce.end(undefined);
