/*---
description: jillclimb lower_stmt::statement::captured_loop_cells
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let init, body, update;
for (let i = (init = () => i, 1); i < 2; update = () => i, ++i) {
  body = () => i;
  i = 9;
}
checkEval(100 * init() + 10 * body() + update(), "200");


;__ce.end(undefined);
