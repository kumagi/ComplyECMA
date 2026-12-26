/*---
description: js_interpreter es2023_features::should_insert_elements_without_deleting
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = [1, 2, 5];
        checkEval(JSON.stringify(arr.toSpliced(2, 0, 3, 4)), "[1,2,3,4,5]");
      

;__ce.end(undefined);
