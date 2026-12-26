/*---
description: js_interpreter es2023_features::should_delete_from_start_to_end_with_no_items
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = [1, 2, 3, 4, 5];
        checkEval(JSON.stringify(arr.toSpliced(2)), "[1,2]");
      

;__ce.end(undefined);
