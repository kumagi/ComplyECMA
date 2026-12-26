/*---
description: js_interpreter function_call_bind::Function_prototype_call_bind_with_Array_prototype_join
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var __join = Function.prototype.call.bind(Array.prototype.join);
        checkEval(__join([1, 2, 3], '-'), "1-2-3");
      

;__ce.end(undefined);
