/*---
description: js_interpreter es2023_features::should_handle_start_beyond_array_length
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = [1, 2, 3];
        checkEval(JSON.stringify(arr.toSpliced(10, 0, 4)), "[1,2,3,4]");
      

;__ce.end(undefined);
