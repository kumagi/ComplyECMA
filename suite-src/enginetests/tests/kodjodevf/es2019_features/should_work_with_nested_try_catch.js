/*---
description: js_interpreter es2019_features::should_work_with_nested_try_catch
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        let result = 'none';
        try {
          try {
            throw new Error('inner');
          } catch {
            result = 'inner-caught';
            throw new Error('outer');
          }
        } catch {
          result += '-outer-caught';
        }
        checkEval(result, "inner-caught-outer-caught");
      

;__ce.end(undefined);
