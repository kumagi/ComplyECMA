/*---
description: jillclimb lower::program::checked_emission_keeps_the_full_work_boundary
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let calls = 0;
function pick(flag) {
  try {
    return flag ? 0x1_0000_0001n : 2n;
  } finally {
    ++calls;
  }
}
checkEval(pick(true) === 4294967297n && pick(false) === 2n && calls === 2, "true");


;__ce.end(undefined);
