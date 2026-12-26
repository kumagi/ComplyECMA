/*---
description: js_interpreter template_literals::should_maintain_type_coercion_in_interpolation
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var num = 42; var bool = true; var arr = [1,2,3];
;
checkEval(`${num} ${bool} ${arr}`, "42 true 1,2,3");

;__ce.end(undefined);
