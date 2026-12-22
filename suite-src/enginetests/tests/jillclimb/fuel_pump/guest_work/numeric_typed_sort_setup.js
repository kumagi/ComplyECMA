/*---
description: jillclimb fuel_pump::guest_work::numeric_typed_sort_setup
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("const input = new Float64Array(1024).fill(7);\ninput[0] = NaN;\ninput[1] = 0;\ninput[1023] = -0;\nfunction sorted(a) {\n  return Object.is(a[0], -0) && Object.is(a[1], 0)\n    && a[2] === 7 && a[1022] === 7 && Number.isNaN(a[1023]);\n}\n"), "0");

;__ce.end(undefined);
