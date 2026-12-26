/*---
description: js_interpreter destructuring_complete::should_support_default_values
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const {a = 5, b = 10} = {a: 3};
          checkEval(a + b, "13");
        

;__ce.end(undefined);
