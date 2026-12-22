/*---
description: jillclimb lower_binding::legacy_functions_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let r;
switch (5) {
  case f():
    r = f();
    break;
  default:
    function f() {
      return 5;
    }
}
checkEval(r === 5 && f === undefined, "true");


;__ce.end(undefined);
