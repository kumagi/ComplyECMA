/*---
description: js_interpreter bitwise_operators::Shift_preserves_sign_arithmetic
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(-8 >> 2, "-2");

;__ce.end(undefined);
