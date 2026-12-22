/*---
description: jillclimb array_edit::copies_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = 0;
let o = {
  get length() {
    log = 1;
    return 3;
  },
  get 1() {
    throw 9;
  },
  get 0() {
    log = log * 10 + 3;
    return 3;
  },
  get 2() {
    log = log * 10 + 4;
    return 4;
  },
};
let i = {
  valueOf() {
    log = log * 10 + 2;
    return -2;
  },
};
let r = Array.prototype.with.call(o, i, 8);
checkEval(log === 1234 && r.length === 3 && r[0] === 3 && r[1] === 8 && r[2] === 4, "true");


;__ce.end(undefined);
