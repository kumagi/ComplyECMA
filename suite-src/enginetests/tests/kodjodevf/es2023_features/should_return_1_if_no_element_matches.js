/*---
description: js_interpreter es2023_features::should_return_1_if_no_element_matches
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = [1, 2, 3];
        checkEval(arr.findLastIndex(x => x > 10), "-1");
      

;__ce.end(undefined);
