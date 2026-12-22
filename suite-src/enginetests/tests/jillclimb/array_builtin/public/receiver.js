/*---
description: jillclimb array_builtin::public::receiver
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let trace = 0;
let obj = {
  length: 3,
  1: 4,
  get 0() {
    trace = 1;
    return this.length;
  },
  set 0(v) {
    trace = trace * 10 + v;
    this[2] = 8;
  },
};
checkEval(Array.prototype.shift.call(obj) === 3 && trace === 14 && obj[1] === 8
  && obj.length === 2, "true");


;__ce.end(undefined);
