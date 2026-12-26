/*---
description: js_interpreter template_literals::should_interpolate_simple_variables
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var name = "Alice";
;
checkEval(`Hello ${name}!`, "Hello Alice!");

;__ce.end(undefined);
