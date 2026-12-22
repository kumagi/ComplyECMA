/*---
description: jillclimb lower_binding::legacy_functions_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
{
  function f() {
    return 4;
  }
  f = 0;
}
checkEval(f() === 4, "true");


;__ce.end(undefined);
