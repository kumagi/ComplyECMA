/*---
description: js_interpreter bitwise_operators::Convert_to_unsigned_32_bit
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(-100 >>> 0, "4294967196");

;__ce.end(undefined);
