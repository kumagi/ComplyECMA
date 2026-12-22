/*---
description: jillclimb lower_binding::lexical_functions
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/
"use strict";
let r;
switch (4) {
  case f():
    r = 8;
    break;
  default:
    function f() {
      return 4;
    }
}
checkEval(r === 8, "true");


;__ce.end(undefined);
