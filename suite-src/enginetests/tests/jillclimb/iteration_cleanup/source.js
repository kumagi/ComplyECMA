/*---
description: jillclimb iteration_cleanup::source
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function capture() {
  let cells = [];
  try {
    for (let i = 0, j = 9; i < 16; ++i, --j) {
      cells[i] = () => i * 100 + j;
      if (i === 1 && Date.now() === 17) continue;
    }
  } catch (e) {
    Date.now();
    throw e;
  }
  Date.now();
  return cells;
}
let cells = capture();
checkEval(cells[0]() === 9 && cells[1]() === 108 && cells[2]() === 207
  && cells[15]() === 1494, "true");


;__ce.end(undefined);
