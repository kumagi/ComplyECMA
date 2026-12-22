/*---
description: jillclimb lower_binding::legacy_functions_9
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var f = 0;
try {
  throw 7;
} catch (f) {
  {
    function f() {
      return 8;
    }
  }
  if (f !== 7) throw f;
}
checkEval(f() === 8, "true");


;__ce.end(undefined);
