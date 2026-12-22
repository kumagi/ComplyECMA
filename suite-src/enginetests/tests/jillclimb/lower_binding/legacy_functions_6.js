/*---
description: jillclimb lower_binding::legacy_functions_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
L: {
  break L;
  function f() {}
}
checkEval(f === undefined, "true");


;__ce.end(undefined);
