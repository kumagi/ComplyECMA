/*---
description: js_interpreter es2023_features::should_handle_numbers_correctly_with_compare_function
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = [10, 2, 30, 4];
        checkEval(JSON.stringify(arr.toSorted((a, b) => a - b)), "[2,4,10,30]");
      

;__ce.end(undefined);
