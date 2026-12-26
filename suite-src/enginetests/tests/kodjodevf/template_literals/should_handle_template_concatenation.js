/*---
description: js_interpreter template_literals::should_handle_template_concatenation
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(`Hello` + " " + `World`, "Hello World");

;__ce.end(undefined);
