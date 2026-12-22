/*---
description: jillclimb copy_properties::execute::getter_order_and_fresh_targets_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const parent = {
  set x(v) {
    throw 11;
  },
};
const t = { __proto__: parent, ...{ x: 42 } };
checkEval(t.x === 42, "true");


;__ce.end(undefined);
