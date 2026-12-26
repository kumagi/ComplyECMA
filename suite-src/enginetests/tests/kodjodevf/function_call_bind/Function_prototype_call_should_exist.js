/*---
description: js_interpreter function_call_bind::Function_prototype_call_should_exist
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(typeof Function.prototype.call, "function");

;__ce.end(undefined);
