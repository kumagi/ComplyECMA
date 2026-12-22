/*---
description: jillclimb lower_stmt::statement::classic_loop_resources_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0, r = {};
r[Symbol.dispose] = () => n++;
function f() {
  for (using x = r;;) return n;
}
let result = f();
checkEval(n - result, "1");


;__ce.end(undefined);
