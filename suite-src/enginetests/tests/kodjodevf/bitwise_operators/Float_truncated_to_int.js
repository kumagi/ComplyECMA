/*---
description: js_interpreter bitwise_operators::Float_truncated_to_int
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(3.7 | 0, "3");

;__ce.end(undefined);
