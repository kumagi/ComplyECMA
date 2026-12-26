/*---
description: js_interpreter function_call_bind::Function_prototype_call_bind_with_Array_prototype_push
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var __push = Function.prototype.call.bind(Array.prototype.push);
        var arr = [1, 2];
        __push(arr, 3);
        checkEval(arr.length, "3");
      

;__ce.end(undefined);
