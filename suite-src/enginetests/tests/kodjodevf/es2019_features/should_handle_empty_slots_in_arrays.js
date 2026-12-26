/*---
description: js_interpreter es2019_features::should_handle_empty_slots_in_arrays
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, 2, , 4, 5];
          const result = arr.flat();
          checkEval(JSON.stringify(result), "[1,2,4,5]");
        

;__ce.end(undefined);
