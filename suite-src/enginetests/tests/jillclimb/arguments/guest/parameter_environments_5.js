/*---
description: jillclimb arguments::guest::parameter_environments_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(x, y = arguments[0]) {
  x = 3;
  arguments[0] = 10;
  return x + y;
}
checkEval(f(7), "10");


;__ce.end(undefined);
