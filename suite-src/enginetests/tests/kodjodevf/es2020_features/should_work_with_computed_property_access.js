/*---
description: js_interpreter es2020_features::should_work_with_computed_property_access
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = { items: ['a', 'b', 'c'] };
          const value = obj?.items?.[1];
          checkEval(value, "b");
        

;__ce.end(undefined);
