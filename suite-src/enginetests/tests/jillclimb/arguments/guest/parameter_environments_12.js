/*---
description: jillclimb arguments::guest::parameter_environments_12
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(x) {
  function x() {}
  return arguments[0] === x ? 1 : 0;
}
checkEval(f(1), "1");


;__ce.end(undefined);
