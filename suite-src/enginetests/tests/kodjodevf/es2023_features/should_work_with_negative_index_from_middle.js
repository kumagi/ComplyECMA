/*---
description: js_interpreter es2023_features::should_work_with_negative_index_from_middle
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = [1, 2, 3, 4, 5];
        checkEval(JSON.stringify(arr.with(-3, 99)), "[1,2,99,4,5]");
      

;__ce.end(undefined);
