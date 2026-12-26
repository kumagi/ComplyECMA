/*---
description: js_interpreter destructuring_complete::should_support_default_values_in_arrays
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const [a = 1, b = 2, c = 3] = [10];
          checkEval(a + b + c, "15");
        

;__ce.end(undefined);
