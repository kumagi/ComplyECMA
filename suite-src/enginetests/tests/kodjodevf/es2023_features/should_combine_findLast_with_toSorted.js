/*---
description: js_interpreter es2023_features::should_combine_findLast_with_toSorted
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = [5, 2, 8, 1, 9, 3];
        const sorted = arr.toSorted((a, b) => a - b);
        checkEval(sorted.findLast(x => x < 7), "5");
      

;__ce.end(undefined);
