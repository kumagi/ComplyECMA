/*---
description: jillclimb lower_binding::lexical_functions_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let r;
{
  r = f();
  label: function f() {
    return 5;
  }
}
checkEval(r === 5 && f() === 5, "true");


;__ce.end(undefined);
