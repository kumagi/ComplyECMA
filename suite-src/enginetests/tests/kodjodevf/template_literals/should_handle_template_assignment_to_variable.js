/*---
description: js_interpreter template_literals::should_handle_template_assignment_to_variable
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var message = `Hello Template Literals!`;
;
checkEval(message, "Hello Template Literals!");

;__ce.end(undefined);
