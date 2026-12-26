/*---
description: js_interpreter bitwise_operators::OR_with_zero
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(42 | 0, "42");

;__ce.end(undefined);
