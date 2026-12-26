/*---
description: js_interpreter es2023_features::should_return_sorted_copy_without_mutating_original
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const original = [3, 1, 4, 1, 5, 9, 2, 6];
        const sorted = original.toSorted();
        checkEval(JSON.stringify({original, sorted}), "{\"original\":[3,1,4,1,5,9,2,6],\"sorted\":[1,1,2,3,4,5,6,9]}");
      

;__ce.end(undefined);
