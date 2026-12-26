/*---
description: js_interpreter bitwise_operators::Unsigned_shift_of_negative_number
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(-1 >>> 0, "4294967295");

;__ce.end(undefined);
