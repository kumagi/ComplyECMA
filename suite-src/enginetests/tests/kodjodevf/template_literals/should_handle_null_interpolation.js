/*---
description: js_interpreter template_literals::should_handle_null_interpolation
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var nullVar = null;
;
checkEval(`Value: ${nullVar}`, "Value: null");

;__ce.end(undefined);
