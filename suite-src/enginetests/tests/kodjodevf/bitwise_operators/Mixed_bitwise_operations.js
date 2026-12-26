/*---
description: js_interpreter bitwise_operators::Mixed_bitwise_operations
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((5 & 3) | (2 << 1), "5");

;__ce.end(undefined);
