/*---
description: js_interpreter es2019_features::should_work_with_multiple_statements_in_catch
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        let count = 0;
        try {
          throw new Error('test');
        } catch {
          count++;
          count++;
        }
        checkEval(count, "2");
      

;__ce.end(undefined);
