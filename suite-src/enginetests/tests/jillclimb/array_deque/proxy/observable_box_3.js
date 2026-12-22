/*---
description: jillclimb array_deque::proxy::observable_box_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let box, num;
Object.defineProperty(Number.prototype, "length", {
  set(v) {
    box = this;
    num = v;
  },
});
checkEval(Array.prototype.push.call(7, 2) === 1 && num === 1 && box[0] === 2
  && box.valueOf() === 7, "true");


;__ce.end(undefined);
