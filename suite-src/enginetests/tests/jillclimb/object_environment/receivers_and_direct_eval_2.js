/*---
description: jillclimb object_environment::receivers_and_direct_eval_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function test() {
  let x = 1, o = { x: 4, eval };
  with (o) eval("x+=3");
  return x === 1 && o.x === 7;
}
checkEval(test(), "true");


;__ce.end(undefined);
