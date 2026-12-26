/*---
description: js_interpreter destructuring_complete::should_support_nested_array_destructuring
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, [2, 3], 4];
          const [a, [b, c], d] = arr;
          checkEval(a + b + c + d, "10");
        

;__ce.end(undefined);
