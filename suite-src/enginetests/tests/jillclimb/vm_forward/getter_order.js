/*---
description: jillclimb vm_forward::getter_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let trace = 0;
const list = {
  get length() {
    trace = trace * 10 + 1;
    return {
      valueOf() {
        trace = trace * 10 + 2;
        return 3.8;
      },
    };
  },
  get 0() {
    trace = trace * 10 + 3;
    this[1] = 4;
    return 7;
  },
  1: 5,
};
function f(a, b, c) {
  "use strict";
  if (this !== 19 || c !== undefined) throw 1;
  return trace * 100 + a * 10 + b;
}
checkEval(f.apply(19, list), "12374");


;__ce.end(undefined);
