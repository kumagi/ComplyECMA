/*---
description: ssrlive/javascript control_flow::test_for_of_loop_empty_array
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let arr = []; let count = 0; for (let x of arr) { count = count + 1; } checkEval(count, "0");

;__ce.end(undefined);
