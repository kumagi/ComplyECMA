/*---
description: jillclimb lower_binding::legacy_functions
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let before = f;
{
  function f() {
    return 1;
  }
}
checkEval(before === undefined && f() === 1, "true");


;__ce.end(undefined);
