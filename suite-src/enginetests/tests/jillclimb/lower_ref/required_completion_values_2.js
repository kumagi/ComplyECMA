/*---
description: jillclimb lower_ref::required_completion_values_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() {
  let x = { n: 4 };
  return eval("(x.n = 7)") + eval("x.n++");
}
checkEval(f(), "14");


;__ce.end(undefined);
