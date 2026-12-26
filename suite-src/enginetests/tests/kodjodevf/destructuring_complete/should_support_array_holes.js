/*---
description: js_interpreter destructuring_complete::should_support_array_holes
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, 2, 3, 4, 5];
          const [a, , c] = arr;
          checkEval(a + c, "4");
        

;__ce.end(undefined);
