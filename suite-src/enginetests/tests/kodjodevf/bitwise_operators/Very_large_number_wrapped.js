/*---
description: js_interpreter bitwise_operators::Very_large_number_wrapped
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(0xFFFFFFFF | 0, "-1");

;__ce.end(undefined);
