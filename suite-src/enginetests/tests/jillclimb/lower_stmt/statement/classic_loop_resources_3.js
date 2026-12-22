/*---
description: jillclimb lower_stmt::statement::classic_loop_resources_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = 0, i = 0, a = {}, b = {};
a[Symbol.dispose] = () => log = log * 10 + 1;
b[Symbol.dispose] = () => log = log * 10 + 2;
L: for (using x = a, y = b; i < 2; i++) {
  log = log * 10 + 3;
  continue L;
}
checkEval(log, "3321");


;__ce.end(undefined);
