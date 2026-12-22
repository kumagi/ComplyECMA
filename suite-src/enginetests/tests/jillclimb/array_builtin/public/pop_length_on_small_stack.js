/*---
description: jillclimb array_builtin::public::pop_length_on_small_stack
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let length = 1;
const row = {
  0: 5,
  get length() {
    return length;
  },
  set length(value) {
    length = value;
  },
  pop: Array.prototype.pop,
};
checkEval(row.pop() === 5 && length === 0 && !(0 in row), "true");


;__ce.end(undefined);
