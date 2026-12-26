/*---
description: js_interpreter bitwise_operators::NOT_with_negative_number
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(~(-1), "0");

;__ce.end(undefined);
