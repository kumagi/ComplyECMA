/*---
description: js_interpreter destructuring_complete::should_support_mixed_object_and_array_destructuring
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const data = {items: [1, 2, 3]};
          const {items: [first, second]} = data;
          checkEval(first + second, "3");
        

;__ce.end(undefined);
