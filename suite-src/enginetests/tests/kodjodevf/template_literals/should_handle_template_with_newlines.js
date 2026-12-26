/*---
description: js_interpreter template_literals::should_handle_template_with_newlines
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(`Line 1
Line 2
Line 3`, "Line 1\nLine 2\nLine 3");

;__ce.end(undefined);
