/*---
description: js_interpreter es2020_features::should_combine_with_nullish_coalescing
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = { user: null };
          const value = obj?.user?.name ?? 'Unknown';
          checkEval(value, "Unknown");
        

;__ce.end(undefined);
