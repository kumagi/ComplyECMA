/*---
description: ssrlive/javascript control_flow::test_for_of_loop
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let arr = []; arr.push(1); arr.push(2); arr.push(3); let sum = 0; for (let x of arr) { sum = sum + x; } checkEval(sum, "6");

;__ce.end(undefined);
