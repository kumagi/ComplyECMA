/*---
description: jillclimb lower_binding::legacy_functions_8
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
switch (1) {
  case 1:
  case 2:
    function f() {
      return 6;
    }
}
checkEval(f() === 6, "true");


;__ce.end(undefined);
