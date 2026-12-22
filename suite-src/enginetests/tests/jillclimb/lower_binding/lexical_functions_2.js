/*---
description: jillclimb lower_binding::lexical_functions_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let r;
{
  r = f();
  function f() {
    return 1;
  }
  function f() {
    return 2;
  }
}
checkEval(r === 2 && f() === 2, "true");


;__ce.end(undefined);
