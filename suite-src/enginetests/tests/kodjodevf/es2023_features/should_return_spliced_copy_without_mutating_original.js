/*---
description: js_interpreter es2023_features::should_return_spliced_copy_without_mutating_original
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const original = [1, 2, 3, 4, 5];
        const spliced = original.toSpliced(2, 2);
        checkEval(JSON.stringify({original, spliced}), "{\"original\":[1,2,3,4,5],\"spliced\":[1,2,5]}");
      

;__ce.end(undefined);
