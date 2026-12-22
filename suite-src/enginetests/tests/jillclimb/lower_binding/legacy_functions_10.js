/*---
description: jillclimb lower_binding::legacy_functions_10
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function g() {
  let r = 9;
  {
    function f() {
      return r;
    }
  }
  return f;
}
checkEval(g()() === 9, "true");


;__ce.end(undefined);
