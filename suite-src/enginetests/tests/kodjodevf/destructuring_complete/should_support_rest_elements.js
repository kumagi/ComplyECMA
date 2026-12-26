/*---
description: js_interpreter destructuring_complete::should_support_rest_elements
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, 2, 3, 4, 5];
          const [a, b, ...rest] = arr;
          checkEval(rest[0] + rest[1] + rest[2], "12");
        

;__ce.end(undefined);
