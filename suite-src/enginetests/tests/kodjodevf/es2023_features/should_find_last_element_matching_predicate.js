/*---
description: js_interpreter es2023_features::should_find_last_element_matching_predicate
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = [1, 2, 3, 4, 5, 4, 3, 2, 1];
        checkEval(arr.findLast(x => x > 3), "4");
      

;__ce.end(undefined);
