/*---
description: js_interpreter bitwise_operators::NaN_becomes_0
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(NaN & 0xFF, "0");

;__ce.end(undefined);
