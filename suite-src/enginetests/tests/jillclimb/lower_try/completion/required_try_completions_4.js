/*---
description: jillclimb lower_try::completion::required_try_completions_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
function f() {
  try {
    throw {};
  } catch ({ x = ++n }) {
    x;
  } finally {
    n *= 3;
  }
}
checkEval(f() === undefined && n === 3, "true");


;__ce.end(undefined);
