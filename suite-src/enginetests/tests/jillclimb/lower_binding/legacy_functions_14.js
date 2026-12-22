/*---
description: jillclimb lower_binding::legacy_functions_14
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function g(arguments) {
  {
    function arguments() {}
  }
  return arguments;
}
checkEval(g(42) === 42, "true");


;__ce.end(undefined);
