/*---
description: jillclimb arguments::guest::parameter_environments_9
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() {
  let arguments = 7;
  return arguments;
}
checkEval(f(1), "7");


;__ce.end(undefined);
