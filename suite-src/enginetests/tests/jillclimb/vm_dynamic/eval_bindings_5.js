/*---
description: jillclimb vm_dynamic::eval_bindings_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() {
  eval("'use strict';var x=4");
  return typeof x === "undefined";
}
checkEval(f(), "true");


;__ce.end(undefined);
