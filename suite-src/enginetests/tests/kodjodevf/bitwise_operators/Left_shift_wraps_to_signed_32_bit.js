/*---
description: js_interpreter bitwise_operators::Left_shift_wraps_to_signed_32_bit
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(1 << 31, "-2147483648");

;__ce.end(undefined);
