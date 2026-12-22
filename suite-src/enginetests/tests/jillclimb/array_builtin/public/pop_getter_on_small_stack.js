/*---
description: jillclimb array_builtin::public::pop_getter_on_small_stack
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const row = {
  length: 1,
  get 0() {
    return 42;
  },
  pop: Array.prototype.pop,
};
checkEval(row.pop() === 42 && row.length === 0 && !(0 in row), "true");


;__ce.end(undefined);
