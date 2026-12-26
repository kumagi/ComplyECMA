/*---
description: js_interpreter bitwise_operators::XOR_between_AND_and_OR
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(8 | 4 ^ 2 & 3, "14");

;__ce.end(undefined);
