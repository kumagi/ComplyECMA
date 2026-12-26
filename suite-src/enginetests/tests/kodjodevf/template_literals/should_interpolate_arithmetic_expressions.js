/*---
description: js_interpreter template_literals::should_interpolate_arithmetic_expressions
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var x = 10; var y = 5;
;
checkEval(`Sum: ${x + y}`, "Sum: 15");

;__ce.end(undefined);
