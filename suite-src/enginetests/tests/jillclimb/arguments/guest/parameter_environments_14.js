/*---
description: jillclimb arguments::guest::parameter_environments_14
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f({ [arguments[1]]: x }) {
  let arguments;
  return x;
}
checkEval(f({ p: 6 }, "p"), "6");


;__ce.end(undefined);
