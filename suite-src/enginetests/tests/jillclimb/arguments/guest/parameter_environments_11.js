/*---
description: jillclimb arguments::guest::parameter_environments_11
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(x) {
  var x;
  arguments[0] = 2;
  return x;
}
checkEval(f(1), "2");


;__ce.end(undefined);
