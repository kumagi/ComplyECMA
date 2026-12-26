/*---
description: js_interpreter es2020_features::should_work_with_ternary_operator
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const value = null;
          const result = value ?? (true ? 'yes' : 'no');
          checkEval(result, "yes");
        

;__ce.end(undefined);
