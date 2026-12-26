/*---
description: js_interpreter array_includes::should_find_NaN_in_array
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, NaN, 3];
          checkEval(arr.includes(NaN), "true");
        

;__ce.end(undefined);
