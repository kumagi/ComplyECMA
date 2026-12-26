/*---
description: js_interpreter function_call_bind::Function_prototype_call_bind_should_work
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var __hasOwnProperty = Function.prototype.call.bind(Object.prototype.hasOwnProperty);
        checkEval(typeof __hasOwnProperty, "function");
      

;__ce.end(undefined);
