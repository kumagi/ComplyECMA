/*---
description: js_interpreter bitwise_operators::Bitwise_AND_higher_than_bitwise_OR
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(1 | 2 & 4, "1");

;__ce.end(undefined);
