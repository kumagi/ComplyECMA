/*---
description: jillclimb lower_stmt::statement::loop_scopes
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
A: for (let i = 0; i < 4; ++i)
  for (let k = 0; k < 3; ++k) {
    switch (k) {
      case 1:
        continue A;
      default:
        n++;
    }
  }
checkEval(n, "4");


;__ce.end(undefined);
