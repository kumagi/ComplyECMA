/*---
description: ssrlive/javascript control_flow::test_for_of_loop_single_element
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let arr = []; arr.push(42); let result = 0; for (let x of arr) { result = x; } checkEval(result, "42");

;__ce.end(undefined);
