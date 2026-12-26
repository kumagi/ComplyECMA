/*---
description: js_interpreter template_literals::should_interpolate_complex_expressions_with_parentheses
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var x = 10; var y = 5;
;
checkEval(`Result: ${(x + y) * 2}`, "Result: 30");

;__ce.end(undefined);
