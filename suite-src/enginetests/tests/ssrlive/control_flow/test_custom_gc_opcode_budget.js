/*---
description: ssrlive/javascript control_flow::test_custom_gc_opcode_budget
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let values = []; for (let i = 0; i < 20; i = i + 1) { values.push({ value: i }); } checkEval(values[19].value, "19");

;__ce.end(undefined);
