/*---
description: jillclimb arguments::guest::parameter_environments_16
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f({ x }) {
  arguments[0] = 42;
  return x;
}
checkEval(f({ x: 6 }), "6");


;__ce.end(undefined);
