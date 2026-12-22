/*---
description: jillclimb lower_resource::resource::suspend_during_initialization
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let order = 0;
function* f() {
  using a = {
    [Symbol.dispose]() {
      order = order * 10 + 3;
    },
  };
  try {
    using b = {
        [Symbol.dispose]() {
          order = order * 10 + 1;
        },
      },
      c = yield 4;
  } finally {
    order = order * 10 + 2;
    yield 5;
  }
}
const unused = f().return(9), g = f();
const a = g.next(), b = g.return(7), partial = order, c = g.next();
checkEval(unused.value === 9 && !a.done && a.value === 4 && !b.done && b.value === 5
  && partial === 12 && c.done && c.value === 7
  ? order
  : 0, "123");


;__ce.end(undefined);
