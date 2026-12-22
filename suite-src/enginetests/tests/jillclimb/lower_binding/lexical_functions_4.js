/*---
description: jillclimb lower_binding::lexical_functions_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
a: b: function f() {
  return 3;
}
checkEval(f() === 3, "true");


;__ce.end(undefined);
