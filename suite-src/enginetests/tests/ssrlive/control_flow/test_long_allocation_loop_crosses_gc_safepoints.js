/*---
description: ssrlive/javascript control_flow::test_long_allocation_loop_crosses_gc_safepoints
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let kept = []; for (let i = 0; i < 20000; i = i + 1) { let item = { value: [i, i + 1] }; if (i === 0 || i === 5000 || i === 10000 || i === 15000) kept.push(item); } checkEval(kept.length + kept[3].value[1], "15005");

;__ce.end(undefined);
