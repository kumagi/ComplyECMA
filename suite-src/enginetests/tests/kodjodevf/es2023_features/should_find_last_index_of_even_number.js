/*---
description: js_interpreter es2023_features::should_find_last_index_of_even_number
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = [1, 3, 5, 8, 10, 7, 9];
        checkEval(arr.findLastIndex(x => x % 2 === 0), "4");
      

;__ce.end(undefined);
