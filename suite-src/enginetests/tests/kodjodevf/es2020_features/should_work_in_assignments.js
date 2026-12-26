/*---
description: js_interpreter es2020_features::should_work_in_assignments
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let x = null;
          x = x ?? 10;
          checkEval(x, "10");
        

;__ce.end(undefined);
