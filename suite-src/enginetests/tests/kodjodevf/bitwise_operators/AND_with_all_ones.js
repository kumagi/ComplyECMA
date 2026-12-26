/*---
description: js_interpreter bitwise_operators::AND_with_all_ones
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(42 & 0xFFFFFFFF, "42");

;__ce.end(undefined);
