/*---
description: jillclimb lower_stmt::statement::captured_loop_cells_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a, b;
for (let i = 0; i < 2; ++i) {
  if (i === 0) a = () => i;
  else b = () => i;
}
checkEval(a() * 10 + b(), "1");


;__ce.end(undefined);
