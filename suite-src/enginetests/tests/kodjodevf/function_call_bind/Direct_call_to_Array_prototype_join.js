/*---
description: js_interpreter function_call_bind::Direct_call_to_Array_prototype_join
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        checkEval(Array.prototype.join.call([1, 2, 3], '-'), "1-2-3");
      

;__ce.end(undefined);
