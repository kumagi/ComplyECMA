/*---
description: js_interpreter es2020_features::should_work_with_object_properties
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = { name: null };
          const result = obj.name ?? 'Anonymous';
          checkEval(result, "Anonymous");
        

;__ce.end(undefined);
