/*---
description: js_interpreter es2023_features::should_work_with_mixed_types
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = [1, 'two', true, null, undefined];
        const reversed = arr.toReversed();
        checkEval(reversed.length, "5");
      

;__ce.end(undefined);
