/*---
description: jillclimb lower_function::execute::shared_parameters_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f({ x }, ...args) {
  var x;
  return x + args[0];
}
checkEval(f({ x: 1 }, 4), "5");


;__ce.end(undefined);
