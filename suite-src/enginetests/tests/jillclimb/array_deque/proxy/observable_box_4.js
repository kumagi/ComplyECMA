/*---
description: jillclimb array_deque::proxy::observable_box_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let box, v;
Object.defineProperty(Number.prototype, "length", { value: 3, writable: true });
Object.defineProperty(Number.prototype, "2", {
  get() {
    box = this;
    return 9;
  },
});
Number.prototype[0] = 3;
Number.prototype[1] = 4;
v = Array.prototype.shift.call(5);
checkEval(v === 3 && box[0] === 4 && box[1] === 9 && box.length === 2, "true");


;__ce.end(undefined);
