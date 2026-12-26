/*---
description: js_interpreter es2023_features::should_work_with_negative_index
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = [1, 2, 3, 4, 5];
        checkEval(JSON.stringify(arr.with(-1, 99)), "[1,2,3,4,99]");
      

;__ce.end(undefined);
