/*---
description: js_interpreter template_literals::should_handle_multiple_interpolations
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var first = "John"; var last = "Doe";
;
checkEval(`Hello ${first} ${last}!`, "Hello John Doe!");

;__ce.end(undefined);
