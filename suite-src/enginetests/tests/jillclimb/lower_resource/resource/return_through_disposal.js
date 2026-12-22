/*---
description: jillclimb lower_resource::resource::return_through_disposal
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
function f() {
  try {
    using x = {
      id: 1,
      [Symbol.dispose]() {
        n = 10 * n + this.id;
      },
    };
    return 7;
  } finally {
    n = 10 * n + 2;
  }
}
checkEval(f() + n, "19");


;__ce.end(undefined);
