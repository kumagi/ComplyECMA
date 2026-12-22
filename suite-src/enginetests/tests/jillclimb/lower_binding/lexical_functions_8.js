/*---
description: jillclimb lower_binding::lexical_functions_8
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function outer({ f }) {
  {
    function f() {}
  }
  return f;
}
checkEval(outer({ f: 7 }) === 7, "true");


;__ce.end(undefined);
