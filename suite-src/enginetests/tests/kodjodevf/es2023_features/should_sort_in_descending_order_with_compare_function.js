/*---
description: js_interpreter es2023_features::should_sort_in_descending_order_with_compare_function
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = [3, 1, 4, 1, 5];
        checkEval(JSON.stringify(arr.toSorted((a, b) => b - a)), "[5,4,3,1,1]");
      

;__ce.end(undefined);
