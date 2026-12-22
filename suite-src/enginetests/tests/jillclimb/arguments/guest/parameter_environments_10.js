/*---
description: jillclimb arguments::guest::parameter_environments_10
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() {
  var arguments;
  return arguments.length;
}
checkEval(f(1, 2, 3), "3");


;__ce.end(undefined);
