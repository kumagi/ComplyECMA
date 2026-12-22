/*---
description: jillclimb lower_binding::legacy_functions_11
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function g(r = 10) {
  {
    function f() {
      "use strict";
      return r;
    }
  }
  return f();
}
checkEval(g() === 10, "true");


;__ce.end(undefined);
