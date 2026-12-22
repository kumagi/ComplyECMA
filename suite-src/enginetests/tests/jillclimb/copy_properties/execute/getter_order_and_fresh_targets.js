/*---
description: jillclimb copy_properties::execute::getter_order_and_fresh_targets
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let trace = 0;
const o = {
  get y() {
    trace = trace * 10 + 2;
    return 3;
  },
  get 0() {
    trace = trace * 10 + 1;
    this.extra = 4;
    return { ...{ z: 9 } }.z;
  },
};
const t = { ...o };
checkEval(trace === 12 && t[0] === 9 && t.y === 3 && t.extra === undefined, "true");


;__ce.end(undefined);
