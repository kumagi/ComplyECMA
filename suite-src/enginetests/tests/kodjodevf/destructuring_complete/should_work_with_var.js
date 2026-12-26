/*---
description: js_interpreter destructuring_complete::should_work_with_var
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var {a, b} = {a: 1, b: 2};
          checkEval(a + b, "3");
        

;__ce.end(undefined);
