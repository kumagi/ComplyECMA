/*---
description: jillclimb arguments::guest::parameter_environments
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(a, b) {
  a = 8;
  arguments[1] = 13;
  return arguments[0] + b;
}
checkEval(f(5, 6), "21");


;__ce.end(undefined);
