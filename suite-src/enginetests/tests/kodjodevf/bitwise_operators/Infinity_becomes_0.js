/*---
description: js_interpreter bitwise_operators::Infinity_becomes_0
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Infinity | 0, "0");

;__ce.end(undefined);
