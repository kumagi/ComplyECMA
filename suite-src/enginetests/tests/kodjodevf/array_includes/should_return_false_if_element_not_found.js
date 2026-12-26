/*---
description: js_interpreter array_includes::should_return_false_if_element_not_found
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, 2, 3, 4, 5];
          checkEval(arr.includes(9), "false");
        

;__ce.end(undefined);
