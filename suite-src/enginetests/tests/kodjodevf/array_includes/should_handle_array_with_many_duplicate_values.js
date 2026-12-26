/*---
description: js_interpreter array_includes::should_handle_array_with_many_duplicate_values
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, 1, 1, 1, 1];
          checkEval(arr.includes(1), "true");
        

;__ce.end(undefined);
