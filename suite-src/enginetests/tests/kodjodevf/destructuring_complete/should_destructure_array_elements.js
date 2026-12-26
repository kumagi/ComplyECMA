/*---
description: js_interpreter destructuring_complete::should_destructure_array_elements
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, 2, 3, 4, 5];
          const [a, b, c] = arr;
          checkEval(a + b + c, "6");
        

;__ce.end(undefined);
