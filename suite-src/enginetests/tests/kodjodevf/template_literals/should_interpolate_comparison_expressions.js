/*---
description: js_interpreter template_literals::should_interpolate_comparison_expressions
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var x = 10; var y = 5;
;
checkEval(`Greater: ${x > y}`, "Greater: true");

;__ce.end(undefined);
