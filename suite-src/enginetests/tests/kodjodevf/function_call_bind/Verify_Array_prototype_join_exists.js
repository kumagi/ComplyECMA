/*---
description: js_interpreter function_call_bind::Verify_Array_prototype_join_exists
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(typeof Array.prototype.join, "function");

;__ce.end(undefined);
