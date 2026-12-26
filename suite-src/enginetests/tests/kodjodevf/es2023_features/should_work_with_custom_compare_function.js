/*---
description: js_interpreter es2023_features::should_work_with_custom_compare_function
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = [10, 5, 40, 25, 1000, 1];
        checkEval(JSON.stringify(arr.toSorted((a, b) => a - b)), "[1,5,10,25,40,1000]");
      

;__ce.end(undefined);
