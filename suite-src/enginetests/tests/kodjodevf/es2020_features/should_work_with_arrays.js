/*---
description: js_interpreter es2020_features::should_work_with_arrays
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [10, 20, 30];
          const value = arr?.[1];
          checkEval(value, "20");
        

;__ce.end(undefined);
