/*---
description: jillclimb lower_binding::lexical_functions_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let f = 3;
{
  function f() {}
  function f() {}
}
checkEval(f === 3, "true");


;__ce.end(undefined);
