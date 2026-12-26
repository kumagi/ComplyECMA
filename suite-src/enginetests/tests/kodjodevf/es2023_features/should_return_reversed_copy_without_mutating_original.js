/*---
description: js_interpreter es2023_features::should_return_reversed_copy_without_mutating_original
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const original = [1, 2, 3, 4, 5];
        const reversed = original.toReversed();
        checkEval(JSON.stringify({original, reversed}), "{\"original\":[1,2,3,4,5],\"reversed\":[5,4,3,2,1]}");
      

;__ce.end(undefined);
