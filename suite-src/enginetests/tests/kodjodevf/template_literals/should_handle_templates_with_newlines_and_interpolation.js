/*---
description: js_interpreter template_literals::should_handle_templates_with_newlines_and_interpolation
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var name = "Alice";
;
checkEval(`Hello ${name}!\nWelcome!`, "Hello Alice!\nWelcome!");

;__ce.end(undefined);
