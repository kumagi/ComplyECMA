/*---
description: js_interpreter es2023_features::should_combine_toReversed_with_findLastIndex
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = [1, 2, 3, 4, 5];
        const reversed = arr.toReversed();
        checkEval(reversed.findLastIndex(x => x > 2), "2");
      

;__ce.end(undefined);
