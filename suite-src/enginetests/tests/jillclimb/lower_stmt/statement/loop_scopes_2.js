/*---
description: jillclimb lower_stmt::statement::loop_scopes_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
A: for (let i = 0; i < 4; ++i) {
  try {
    switch (i) {
      case 1:
        continue A;
      case 2:
        break A;
    }
    n += 10;
  } finally {
    n += i;
  }
}
checkEval(n, "13");


;__ce.end(undefined);
