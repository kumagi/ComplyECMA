/*---
description: jillclimb lower_binding::lexical_functions_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
switch (2) {
  case 1:
    function f() {}
  case 2:
    function f() {
      return 4;
    }
}
checkEval(f() === 4, "true");


;__ce.end(undefined);
