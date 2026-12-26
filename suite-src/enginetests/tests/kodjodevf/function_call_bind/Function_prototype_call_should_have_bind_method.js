/*---
description: js_interpreter function_call_bind::Function_prototype_call_should_have_bind_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(typeof Function.prototype.call.bind, "function");

;__ce.end(undefined);
