/*---
description: jillclimb builtin_work::collect_after_throw
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let err = {}, caught, reads = 0, closed = 0;
let i = {
  next() {
    if (++reads === 1) return { value: 8 };
    if (reads === 2)
      return {
        get value() {
          throw err;
        },
      };
    return { done: true };
  },
  return() {
    closed++;
  },
};
try {
  Iterator.prototype.toArray.call(i);
} catch (e) {
  caught = e;
}
const a = Iterator.prototype.toArray.call(i);
checkEval(a.length === 0 && caught === err && reads === 3 && closed === 0, "true");


;__ce.end(undefined);
