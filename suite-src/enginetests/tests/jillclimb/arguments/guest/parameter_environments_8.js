/*---
description: jillclimb arguments::guest::parameter_environments_8
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(arguments) {
  return arguments;
}
checkEval(f(9), "9");


;__ce.end(undefined);
