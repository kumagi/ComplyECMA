/*---
description: jillclimb lower_iteration::iteration::guest_return_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = 0;
function sequence(value, mark) {
  let it = {};
  it[Symbol.iterator] = function() {
    return this;
  };
  it.next = () => ({ value, done: false });
  it.return = () => {
    log = 10 * log + mark;
    return {};
  };
  return it;
}
let a = sequence(1, 3), b = sequence(2, 2);
function f() {
  for (let i of a)
    for (let j of b) {
      try {
        return i + j;
      } finally {
        log = 10 * log + 1;
      }
    }
}
let v = f();
checkEval(log * 10 + v, "1233");


;__ce.end(undefined);
