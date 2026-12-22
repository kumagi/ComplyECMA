/*---
description: jillclimb arguments::guest::parameter_environments_15
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(a = () => arguments.length) {
  let arguments;
  return a();
}
checkEval(f(undefined, 9), "2");


;__ce.end(undefined);
