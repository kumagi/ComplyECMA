/*---
description: js_interpreter es2023_features::should_replace_at_last_index
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = [10, 20, 30];
        checkEval(JSON.stringify(arr.with(2, 999)), "[10,20,999]");
      

;__ce.end(undefined);
