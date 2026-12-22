/*---
description: jillclimb lower_ref::required_completion_values_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() {
  let x = { n: 4 };
  return eval("17; if (false) x.n++") === undefined ? 1 : 0;
}
checkEval(f(), "1");


;__ce.end(undefined);
