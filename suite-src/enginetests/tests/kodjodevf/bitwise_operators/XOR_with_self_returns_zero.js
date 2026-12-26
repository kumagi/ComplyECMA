/*---
description: js_interpreter bitwise_operators::XOR_with_self_returns_zero
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(42 ^ 42, "0");

;__ce.end(undefined);
