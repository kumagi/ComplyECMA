/*---
description: jillclimb arguments::guest::parameter_environments_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(...r) {
  arguments[0] = 9;
  return r[0];
}
checkEval(f(2), "2");


;__ce.end(undefined);
