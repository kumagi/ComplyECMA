/*---
description: jillclimb lower_binding::legacy_functions_13
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function g(read = () => arguments) {
  {
    function arguments() {
      return 3;
    }
  }
  return arguments() === 3 && read().length === 0;
}
checkEval(g(), "true");


;__ce.end(undefined);
