/*---
description: js_interpreter bitwise_operators::AND_with_zero
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(255 & 0, "0");

;__ce.end(undefined);
