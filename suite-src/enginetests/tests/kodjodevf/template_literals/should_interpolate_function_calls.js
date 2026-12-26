/*---
description: js_interpreter template_literals::should_interpolate_function_calls
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function greet(n) { return "Hi " + n; }
;
var name = "Alice";
;
checkEval(`Message: ${greet(name)}`, "Message: Hi Alice");

;__ce.end(undefined);
