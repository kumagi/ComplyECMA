/*---
description: jillclimb lower_binding::dispose_only_after_reaching_using_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let sum = 0;
for (let i = 0; i < 3; ++i) {
  if (i === 1) continue;
  using x = {
    [Symbol.dispose]() {
      sum += i + 1;
    },
  };
  using y = null;
}
checkEval(sum === 4, "true");


;__ce.end(undefined);
