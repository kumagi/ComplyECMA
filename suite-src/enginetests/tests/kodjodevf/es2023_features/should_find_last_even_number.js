/*---
description: js_interpreter es2023_features::should_find_last_even_number
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = [1, 3, 5, 8, 10, 7, 9];
        checkEval(arr.findLast(x => x % 2 === 0), "10");
      

;__ce.end(undefined);
