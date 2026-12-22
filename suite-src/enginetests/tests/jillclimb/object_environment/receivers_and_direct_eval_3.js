/*---
description: jillclimb object_environment::receivers_and_direct_eval_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function test() {
  var x = 3;
  let o = { x: 2 };
  with (o) var x = 1;
  return x === 3 && o.x === 1;
}
checkEval(test(), "true");


;__ce.end(undefined);
