/*---
description: jillclimb arguments::guest::parameter_environments_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() {
  return () => arguments[1];
}
checkEval(f(8, 3)(), "3");


;__ce.end(undefined);
