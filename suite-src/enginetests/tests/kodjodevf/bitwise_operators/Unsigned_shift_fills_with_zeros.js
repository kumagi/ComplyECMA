/*---
description: js_interpreter bitwise_operators::Unsigned_shift_fills_with_zeros
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(-8 >>> 2, "1073741822");

;__ce.end(undefined);
