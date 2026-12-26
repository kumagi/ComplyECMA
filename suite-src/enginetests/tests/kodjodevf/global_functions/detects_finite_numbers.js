/*---
description: js_interpreter global_functions::detects_finite_numbers
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
isFinite(123)
;
checkEval(isFinite(123.45), "true");
checkEval(isFinite(-123), "true");
checkEval(isFinite("123"), "true");

;__ce.end(undefined);
