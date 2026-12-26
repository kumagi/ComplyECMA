/*---
description: js_interpreter template_literals::should_interpolate_boolean_expressions
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var age = 25;
;
checkEval(`Adult: ${age >= 18}`, "Adult: true");

;__ce.end(undefined);
