/*---
description: js_interpreter template_literals::should_handle_undefined_interpolation
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var undefinedVar;
;
checkEval(`Value: ${undefinedVar}`, "Value: undefined");

;__ce.end(undefined);
