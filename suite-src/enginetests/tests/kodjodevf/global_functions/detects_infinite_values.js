/*---
description: js_interpreter global_functions::detects_infinite_values
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
isFinite(Infinity)
;
checkEval(isFinite(-Infinity), "false");
checkEval(isFinite(NaN), "false");

;__ce.end(undefined);
