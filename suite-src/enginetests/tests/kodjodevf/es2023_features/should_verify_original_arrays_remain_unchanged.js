/*---
description: js_interpreter es2023_features::should_verify_original_arrays_remain_unchanged
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const original = [3, 1, 4];
        const a = original.toReversed();
        const b = original.toSorted();
        const c = original.toSpliced(1, 1);
        const d = original.with(0, 99);
        
        // Verify original unchanged
        checkEval(JSON.stringify({
          original,
          allUnchanged: JSON.stringify(original) === '[3,1,4]'
        }), "{\"original\":[3,1,4],\"allUnchanged\":true}");
      

;__ce.end(undefined);
