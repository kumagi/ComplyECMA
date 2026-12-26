/*---
description: js_interpreter set::Set_with_number_values
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var globalSet6 = new Set()
;
globalSet6.add(42)
;
globalSet6.add(3.14)
;
globalSet6.add(0)
;
checkEval(globalSet6.has(42), "true");
checkEval(globalSet6.has(3.14), "true");
checkEval(globalSet6.has(0), "true");
checkEval(globalSet6.size, "3");

;__ce.end(undefined);
