/*---
description: jillclimb arguments::guest::parameter_environments_13
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(a = arguments) {
  var arguments = 6;
  return arguments + a.length;
}
checkEval(f(undefined, 9), "8");


;__ce.end(undefined);
