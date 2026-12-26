/*---
description: js_interpreter array_includes::should_handle_sparse_arrays
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, undefined, 3]; // array with explicit undefined
          checkEval(arr.includes(undefined), "true");
        

;__ce.end(undefined);
