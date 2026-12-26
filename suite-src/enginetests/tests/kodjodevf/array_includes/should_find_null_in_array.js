/*---
description: js_interpreter array_includes::should_find_null_in_array
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, null, 3];
          checkEval(arr.includes(null), "true");
        

;__ce.end(undefined);
