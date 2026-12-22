/*---
description: jillclimb lower_function::execute::parameter_closures_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let y = 9;
function f(get = () => y) {
  var y = 3;
  return 10 * get() + y;
}
checkEval(f(), "93");


;__ce.end(undefined);
