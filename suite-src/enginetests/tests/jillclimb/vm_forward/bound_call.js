/*---
description: jillclimb vm_forward::bound_call
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const receiver = {};
function f(a, b, c, d) {
  "use strict";
  if (this !== receiver || d !== receiver) throw 1;
  return a * 100 + b * 10 + c;
}
const g = f.bind(receiver, 1).bind({}, 2);
if (g.length !== 2 || g.name !== "bound bound f" || g.prototype !== undefined)
  throw 2;
checkEval(g.call(7, 3, receiver), "123");


;__ce.end(undefined);
