/*---
description: js_interpreter es2020_features::should_work_with_method_calls
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {
            greet: function() { return 'Hello'; }
          };
          const value = obj?.greet?.();
          checkEval(value, "Hello");
        

;__ce.end(undefined);
